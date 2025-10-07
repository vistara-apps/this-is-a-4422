import axios from 'axios';

// Farcaster Hub API base URL
const FARCASTER_HUB_URL = 'https://hub-api.farcaster.xyz:2281';

class FarcasterService {
  constructor() {
    this.api = axios.create({
      baseURL: FARCASTER_HUB_URL,
      timeout: 10000,
    });
  }

  // Get user data by Farcaster ID
  async getUserDataByFid(fid) {
    try {
      const response = await this.api.get(`/v1/userDataByFid?fid=${fid}`);
      return this.parseUserData(response.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
      return null;
    }
  }

  // Get user's casts to analyze interests
  async getCastsByFid(fid, limit = 50) {
    try {
      const response = await this.api.get(`/v1/castsByFid?fid=${fid}&limit=${limit}`);
      return this.parseCasts(response.data);
    } catch (error) {
      console.error('Error fetching casts:', error);
      return [];
    }
  }

  // Get user's following list to find potential gift recipients
  async getFollowingByFid(fid, limit = 100) {
    try {
      const response = await this.api.get(`/v1/linksByFid?fid=${fid}&link_type=follow&limit=${limit}`);
      return this.parseFollowing(response.data);
    } catch (error) {
      console.error('Error fetching following:', error);
      return [];
    }
  }

  // Parse user data from Farcaster response
  parseUserData(data) {
    if (!data || !data.messages) return null;

    const userData = {
      fid: null,
      username: null,
      displayName: null,
      bio: null,
      pfpUrl: null,
      birthday: null,
      interests: [],
    };

    data.messages.forEach(message => {
      if (message.data?.userDataBody) {
        const body = message.data.userDataBody;
        switch (body.type) {
          case 'USER_DATA_TYPE_USERNAME':
            userData.username = body.value;
            break;
          case 'USER_DATA_TYPE_DISPLAY':
            userData.displayName = body.value;
            break;
          case 'USER_DATA_TYPE_BIO':
            userData.bio = body.value;
            userData.interests = this.extractInterestsFromBio(body.value);
            break;
          case 'USER_DATA_TYPE_PFP':
            userData.pfpUrl = body.value;
            break;
        }
      }
    });

    userData.fid = data.messages[0]?.data?.fid || null;
    return userData;
  }

  // Parse casts to extract interests and potential birthday mentions
  parseCasts(data) {
    if (!data || !data.messages) return [];

    return data.messages.map(message => {
      const cast = message.data?.castAddBody;
      if (!cast) return null;

      return {
        hash: message.hash,
        text: cast.text,
        timestamp: message.data.timestamp,
        mentions: cast.mentions || [],
        embeds: cast.embeds || [],
        interests: this.extractInterestsFromText(cast.text),
        hasBirthdayMention: this.detectBirthdayMention(cast.text),
      };
    }).filter(Boolean);
  }

  // Parse following list
  parseFollowing(data) {
    if (!data || !data.messages) return [];

    return data.messages.map(message => {
      const link = message.data?.linkBody;
      if (!link || link.type !== 'follow') return null;

      return {
        fid: link.targetFid,
        timestamp: message.data.timestamp,
      };
    }).filter(Boolean);
  }

  // Extract interests from bio text
  extractInterestsFromBio(bio) {
    if (!bio) return [];

    const interests = [];
    const keywords = {
      technology: ['tech', 'developer', 'coding', 'software', 'AI', 'blockchain', 'crypto'],
      coffee: ['coffee', 'espresso', 'latte', 'barista', 'cafe'],
      books: ['books', 'reading', 'author', 'writer', 'literature'],
      gaming: ['gaming', 'gamer', 'games', 'esports', 'streaming'],
      music: ['music', 'musician', 'artist', 'singing', 'producer'],
      art: ['art', 'artist', 'design', 'creative', 'painting', 'drawing'],
      plants: ['plants', 'gardening', 'nature', 'green', 'sustainability'],
      cooking: ['cooking', 'chef', 'food', 'recipes', 'culinary'],
      fitness: ['fitness', 'gym', 'workout', 'health', 'running'],
      travel: ['travel', 'adventure', 'explore', 'wanderlust'],
    };

    const lowerBio = bio.toLowerCase();
    
    Object.entries(keywords).forEach(([interest, words]) => {
      if (words.some(word => lowerBio.includes(word))) {
        interests.push(interest);
      }
    });

    return [...new Set(interests)]; // Remove duplicates
  }

  // Extract interests from cast text
  extractInterestsFromText(text) {
    if (!text) return [];
    return this.extractInterestsFromBio(text);
  }

  // Detect birthday mentions in text
  detectBirthdayMention(text) {
    if (!text) return false;
    
    const birthdayKeywords = [
      'birthday', 'bday', 'born', 'anniversary', 'celebrating',
      'turns', 'age', 'years old', 'happy birthday', 'birth'
    ];

    const lowerText = text.toLowerCase();
    return birthdayKeywords.some(keyword => lowerText.includes(keyword));
  }

  // Analyze user's social graph for gift recipients
  async analyzeSocialGraph(fid) {
    try {
      const [userData, casts, following] = await Promise.all([
        this.getUserDataByFid(fid),
        this.getCastsByFid(fid),
        this.getFollowingByFid(fid),
      ]);

      // Extract potential recipients from interactions
      const recipients = [];
      const mentionedUsers = new Map();

      // Analyze casts for frequently mentioned users
      casts.forEach(cast => {
        if (cast.mentions) {
          cast.mentions.forEach(mention => {
            const count = mentionedUsers.get(mention) || 0;
            mentionedUsers.set(mention, count + 1);
          });
        }
      });

      // Get top mentioned users as potential recipients
      const topMentioned = Array.from(mentionedUsers.entries())
        .sort(([,a], [,b]) => b - a)
        .slice(0, 10);

      for (const [mentionedFid, count] of topMentioned) {
        const mentionedUser = await this.getUserDataByFid(mentionedFid);
        if (mentionedUser) {
          recipients.push({
            ...mentionedUser,
            relationship: this.inferRelationship(count, casts),
            interactionCount: count,
          });
        }
      }

      return {
        user: userData,
        potentialRecipients: recipients,
        totalCasts: casts.length,
        followingCount: following.length,
      };
    } catch (error) {
      console.error('Error analyzing social graph:', error);
      return null;
    }
  }

  // Infer relationship type based on interaction patterns
  inferRelationship(interactionCount, casts) {
    if (interactionCount >= 10) return 'friend';
    if (interactionCount >= 5) return 'colleague';
    return 'acquaintance';
  }

  // Mock function for demo - in production this would use real Farcaster data
  async getMockFarcasterData(fid) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const mockUsers = {
      '12345': {
        fid: '12345',
        username: 'sarah.eth',
        displayName: 'Sarah Chen',
        bio: 'Tech enthusiast, coffee lover, and avid reader. Building the future with code ☕📚',
        pfpUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
        interests: ['technology', 'coffee', 'books'],
        birthday: '03-15',
      },
      '67890': {
        fid: '67890',
        username: 'mike.base',
        displayName: 'Michael Rodriguez',
        bio: 'Gamer, music producer, and crypto native. Always building something cool 🎮🎵',
        pfpUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
        interests: ['gaming', 'music', 'tech'],
        birthday: '12-08',
      },
      '54321': {
        fid: '54321',
        username: 'emma.art',
        displayName: 'Emma Wilson',
        bio: 'Artist, plant mom, and cooking enthusiast. Creating beauty in everyday moments 🎨🌱',
        pfpUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',
        interests: ['art', 'plants', 'cooking'],
        birthday: '06-20',
      },
    };

    return mockUsers[fid] || null;
  }
}

export const farcasterService = new FarcasterService();