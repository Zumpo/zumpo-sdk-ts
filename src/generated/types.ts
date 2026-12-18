// GENERATED FILE — DO NOT EDIT MANUALLY.
// Generated from the Zumpo OpenAPI specification.


export interface components {
  schemas: {
    AcceptConversationRequestDto: {
      accountId: string;
      message: string;
    };
    AcceptInvitationDto: {
      email: string;
      name?: string | null;
      password?: string;
      token: string;
    };
    AccountAdsCapabilitiesDto: {
      objectives: string[];
      supported: boolean;
    };
    AccountAnalyticsCapabilitiesDto: {
      accountMetrics: string[];
      postMetrics: string[];
      supported: boolean;
    };
    AccountCapabilitiesResponseDto: {
      accountId: string;
      ads: components['schemas']["AccountAdsCapabilitiesDto"];
      analytics: components['schemas']["AccountAnalyticsCapabilitiesDto"];
      canPublish: boolean;
      inbox: components['schemas']["AccountInboxCapabilitiesDto"];
      maxMediaItems: number;
      maxTextLength: number | null;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      profileId: string;
      requiredOptions: string[];
      status: "active" | "reconnect_required" | "disconnected" | "error";
      supportedPostTypes: Array<"text" | "image" | "video" | "document" | "carousel" | "thread">;
      supportsCarousel: boolean;
      supportsDocument: boolean;
      supportsFirstComment: boolean;
      supportsImage: boolean;
      supportsNativeScheduling: boolean;
      supportsScheduling: boolean;
      supportsThreads: boolean;
      supportsVideo: boolean;
    };
    AccountCapabilityDto: {
      accountId: string;
      capabilities: components['schemas']["PlatformCapabilitiesDto"];
      freshness: "fresh" | "stale";
      observedAt: string;
      profileId: string;
    };
    AccountDailyPostUsageResponseDto: {
      accountId: string;
      dailyCap: number | null;
      date: string;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      remaining: number | null;
      resetsAt: string;
      used: number;
    };
    AccountDisconnectDto: {
      avatarUrl: string | null;
      connectedAt: string | null;
      displayName: string | null;
      id: string;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      platformAccountId: string;
      profileId: string;
      revocationStatus: "pending" | "complete";
      status: "active" | "reconnect_required" | "disconnected" | "error";
      username: string;
    };
    AccountDto: {
      avatarUrl: string | null;
      connectedAt: string | null;
      connectionPurpose?: "meta_ads";
      displayName: string | null;
      id: string;
      isParked?: boolean;
      metadata?: components['schemas']["LinkedInAccountMetadataDto"];
      parkedAt?: string | null;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      platformAccountId: string;
      profileId: string;
      status: "active" | "reconnect_required" | "disconnected" | "error";
      username: string;
      xCapabilities?: components['schemas']["AccountXCapabilitiesDto"];
    };
    AccountExternalPostDto: {
      _id: string;
      content: string | null;
      mediaItems?: components['schemas']["ExternalPostMediaItemDto"][];
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon";
      platformPostId: string;
      publishedAt: string;
    };
    AccountGroupDeleteResponseDto: {
      message?: string;
    };
    AccountGroupDto: {
      accountIds: string[];
      id: string;
      name: string;
    };
    AccountGroupListDto: {
      data: components['schemas']["AccountGroupDto"][];
      groups: components['schemas']["ZernioAccountGroupProjectionDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    AccountGroupMutationResponseDto: {
      accountIds: string[];
      group: components['schemas']["ZernioAccountGroupProjectionDto"];
      id: string;
      message: string;
      name: string;
    };
    AccountHealthDto: {
      lastCheckedAt: string | null;
      lastErrorCode: string | null;
      needsReconnect: boolean;
      nextCheckAt: string;
      permissionStatus: "ok" | "insufficient" | "unknown";
      refreshTokenPresent: boolean | null;
      tokenRefreshStatus: "supported" | "not_supported" | "failing" | "unknown";
      tokenRefreshSupported: boolean;
      tokenStatus: "valid" | "expired" | "revoked";
    };
    AccountHealthEntryDto: {
      canPost: boolean | null;
      evidenceAgeSeconds: number | null;
      id: string;
      issues: Array<"account_disconnected" | "connection_error" | "token_revoked" | "token_expired" | "permissions_insufficient" | "reconnect_required" | "last_check_failed" | "health_unknown" | "health_stale">;
      lastCheckedAt: string | null;
      needsReconnect: boolean | null;
      needsRefresh: boolean;
      nextCheckAt: string | null;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      postingDelay: components['schemas']["AccountHealthPostingDelayDto"] | null;
      profileId: string;
      providerError: components['schemas']["AccountHealthProviderErrorDto"] | null;
      recommendations: Array<"reconnect_account" | "reauthorize_scopes" | "wait_for_health_check">;
      refreshTokenPresent: boolean | null;
      state: "healthy" | "degraded" | "blocked" | "unknown";
      status: "active" | "reconnect_required" | "disconnected" | "error";
      tokenRefreshStatus: "supported" | "not_supported" | "failing" | "unknown";
      tokenRefreshSupported: boolean;
      tokenValid: boolean | null;
    };
    AccountHealthOverviewDto: {
      accounts?: components['schemas']["CanonicalAccountHealthEntryDto"][];
      data: components['schemas']["AccountHealthEntryDto"][];
      generatedAt: string;
      hasMore: boolean;
      nextCursor: string | null;
      scope: components['schemas']["AccountHealthScopeDto"];
      summary: components['schemas']["AccountHealthSummaryDto"];
    };
    AccountHealthPostingDelayDto: {
      nextAvailableAt: string | null;
      oldestQueuedAt: string | null;
      queuedPosts: number;
      reason: "daily_cap" | "rate_limited";
    };
    AccountHealthProviderErrorDto: {
      category: "auth" | "permissions" | "rate_limit" | "transient" | "internal" | null;
      code: string;
      message: string;
      occurredAt: string | null;
    };
    AccountHealthScopeDto: {
      filtered: boolean;
      platforms: Array<"instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads">;
      profileIds: string[];
    };
    AccountHealthSummaryDto: {
      blocked: number;
      degraded: number;
      error?: number;
      healthy: number;
      issues: Array<"account_disconnected" | "connection_error" | "token_revoked" | "token_expired" | "permissions_insufficient" | "reconnect_required" | "last_check_failed" | "health_unknown" | "health_stale">;
      needsReconnect?: number;
      needsRefresh: number;
      oldestCheckedAt: string | null;
      recommendations: Array<"reconnect_account" | "reauthorize_scopes" | "wait_for_health_check">;
      total: number;
      unknown: number;
      warning?: number;
    };
    AccountInboxCapabilitiesDto: {
      comments: boolean;
      dm: boolean;
      mentions: boolean;
      reactions: boolean;
      reviews: boolean;
      supported: boolean;
    };
    AccountListDto: {
      accounts: components['schemas']["AccountListProjectionDto"][];
      data: components['schemas']["AccountDto"][];
      hasMore: boolean;
      nextCursor: string | null;
      pagination?: components['schemas']["AccountListPaginationDto"];
    };
    AccountListPaginationDto: {
      limit: number;
      page: number;
      pages: number;
      total: number;
    };
    AccountListProjectionDto: {
      _id: string;
      displayName?: string;
      isActive: boolean;
      metadata?: components['schemas']["LinkedInAccountMetadataDto"];
      needsReconnection: boolean;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads" | "googlebusiness";
      profileId: string;
      profilePicture: string | null;
      username: string;
    };
    AccountMetricRowDto: {
      accountId: string | null;
      date: string;
      metrics: Record<string, number | null>;
      platform: string | null;
      profileId: string | null;
      username: string | null;
    };
    AccountMetricsMetaDto: {
      attribution: "publish" | "received";
      entity: "accounts";
      fromDate: string;
      granularity: "total" | "day" | "week" | "month";
      groupBy: "account" | "platform" | "none";
      stale: boolean;
      staleSince: string | null;
      toDate: string;
    };
    AccountMetricsResponseDto: {
      data: components['schemas']["AccountMetricRowDto"][];
      meta: components['schemas']["AccountMetricsMetaDto"];
      pagination: components['schemas']["PlatformQueryPaginationDto"];
    };
    AccountParkSkippedDto: {
      accountId: string;
      reason: "not_found" | "already_parked" | "already_disconnected" | "not_parked" | "linked_incoming_webhook";
    };
    AccountPlanTierDto: {
      unitCents: number;
      upToAccounts: number | null;
    };
    AccountPostDto: {
      boardId?: string;
      boardOwnerUsername?: string;
      commentCount?: number;
      createdTime?: string;
      description?: string;
      id: string;
      isOwner?: boolean;
      likeCount?: number;
      link?: string;
      mediaType?: string;
      message: string;
      permalink?: string;
      picture?: string;
      platform: string;
      reactionCount?: number;
      shareCount?: number;
      title?: string;
    };
    AccountPostsPaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    AccountPostsResponseDto: {
      lastUpdated: string;
      pagination: components['schemas']["AccountPostsPaginationDto"];
      posts: components['schemas']["AccountPostDto"][];
      status: "success";
    };
    AccountSoundItemDto: {
      artist: string | null;
      artworkUrl: string | null;
      audioType: "music" | "original_sound" | "trending" | null;
      durationSeconds: number | null;
      eligible: boolean | null;
      id: string;
      platform: "instagram";
      previewUrl: string | null;
      title: string | null;
      trendingRank: number | null;
    };
    AccountSoundsResponseDto: {
      platform: "instagram";
      sounds: components['schemas']["AccountSoundItemDto"][];
      total: number;
      type: "music" | "original_sound" | "trending";
    };
    AccountSubscriptionDto: {
      connectedAccounts: number;
      currentPeriodEnd: string | null;
      endsAt: string | null;
      freeAccounts: number;
      monthlyCents: number;
      status: string | null;
      tiers: components['schemas']["AccountPlanTierDto"][];
      topUpAmountsUsd: string[];
    };
    AccountWithFollowerStatsDto: {
      _id: string;
      currentFollowers: number;
      dataPoints: number;
      displayName?: string;
      followersCount: number;
      followersLastUpdated: string;
      growth: number;
      growthPercentage: number;
      isActive: boolean;
      lastUpdated: string;
      metadata?: components['schemas']["LinkedInAccountMetadataDto"];
      needsReconnection: boolean;
      parentAccountId: string | null;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads" | "googlebusiness";
      profileId: string;
      profilePicture: string | null;
    };
    AccountXCapabilitiesDto: {
      analytics: boolean;
      inbox: boolean;
    };
    AdAccountDto: {
      accountStatus: number;
      currency: string;
      disableReason?: number;
      id: string;
      name: string;
      selectable: boolean;
      timezoneName?: string;
      timezoneOffsetHoursUtc?: number;
      unusableReason: string | null;
    };
    AdAccountFinanceResponseDto: {
      adAccountId: string;
      amountSpent: number | null;
      balance: number | null;
      currency: string;
      fundingSource: components['schemas']["AdAccountFundingSourceDto"] | null;
      spendCap: number | null;
    };
    AdAccountFundingSourceDto: {
      displayString: string | null;
      type: number | null;
    };
    AdAccountHealthBlockerDto: {
      check: string;
      code: string;
      fix?: components['schemas']["AdAccountHealthFixDto"];
      hint: string;
      message: string;
    };
    AdAccountHealthCheckDto: {
      code?: string;
      fix?: components['schemas']["AdAccountHealthFixDto"];
      hint?: string;
      id: "account_status" | "payment" | "spend_cap" | "page" | "instagram" | "lead_terms" | "pixel" | "whatsapp" | "last_refusal";
      message: string;
      status: "ok" | "warning" | "error" | "missing" | "unknown";
      title: string;
    };
    AdAccountHealthFixDto: {
      label: string;
      url: string;
    };
    AdAccountMetricsResponseDto: {
      meta: components['schemas']["MetricsMetaDto"];
      results: Record<string, number>;
    };
    AdAccountScopedPagingDto: {
      after: string | null;
    };
    AdAccountUserAssignedDto: {
      adAccountId: string;
      user: components['schemas']["AdAccountUserDto"];
    };
    AdAccountUserDto: {
      id: string;
      tasks: string[];
    };
    AdAccountUserRemovedDto: {
      adAccountId: string;
      removed: boolean;
      userId: string;
    };
    AdAccountsResponseDto: {
      accounts: components['schemas']["AdAccountDto"][];
    };
    AdAnalyticsResponseDto: {
      ad: components['schemas']["AdAnalyticsSummaryDto"];
      coverage: components['schemas']["AdCoverageDto"];
      daily: components['schemas']["AdDailyMetricsPointDto"][];
      metrics: components['schemas']["AdMetricsDto"];
    };
    AdAnalyticsSummaryDto: {
      adSetId: string | null;
      campaignId: string | null;
      currency: string | null;
      id: string;
      name: string | null;
      platform: string;
      platformAdAccountId: string | null;
      status: "active" | "paused" | "pending_review" | "rejected" | "completed" | "cancelled" | "error";
    };
    AdAudienceCompanyDto: {
      domain?: string;
      linkedinPageUrl?: string;
      name?: string;
      website?: string;
    };
    AdAudienceConsentDto: {
      adPersonalization?: "granted" | "denied" | "unspecified";
      adUserData?: "granted" | "denied" | "unspecified";
    };
    AdAudienceDto: {
      createdAt: string | null;
      description: string | null;
      name: string | null;
      platformAudienceId: string;
      retentionDays: number | null;
      size: number | null;
      status: string | null;
      type: "customer_list" | "website" | "lookalike" | "meta_engagement" | null;
      updatedAt: string | null;
    };
    AdAudienceResponseDto: {
      audience: components['schemas']["AdAudienceDto"];
    };
    AdAudienceUserDto: {
      consent?: components['schemas']["AdAudienceConsentDto"];
      email?: string;
      region?: string;
    };
    AdAudienceUsersDto: {
      accountId: string;
      consent?: components['schemas']["AdAudienceConsentDto"];
      dataSource?: "first_party" | "partner_provided" | "both";
      platform?: string;
      region?: string;
      users: components['schemas']["AdAudienceUserDto"][];
    };
    AdAudienceUsersResponseDto: {
      droppedForConsent?: number;
      lduApplied?: boolean;
      message: string;
      numInvalid: number;
      numReceived: number;
    };
    AdAudiencesPagingDto: {
      after: string | null;
    };
    AdCampaignAnalyticsResponseDto: {
      campaign: components['schemas']["AdCampaignAnalyticsSummaryDto"];
      coverage: components['schemas']["AdCoverageDto"];
      daily: components['schemas']["AdDailyMetricsPointDto"][];
      metrics: components['schemas']["AdMetricsDto"];
    };
    AdCampaignAnalyticsSummaryDto: {
      adCount: number;
      currency: string | null;
      id: string;
      name: string | null;
      platform: string;
      platformAdAccountId: string | null;
      status: "active" | "pending_review" | "paused" | "error" | "completed" | "cancelled" | "rejected";
    };
    AdCampaignDetailsResponseDto: {
      campaign: Record<string, unknown>;
    };
    AdCampaignDto: {
      accountId: string;
      adCount: number;
      campaignName: string | null;
      currency: string | null;
      earliestAd: string;
      latestAd: string;
      metrics: components['schemas']["AdMetricsDto"];
      platform: string;
      platformAdAccountId: string;
      platformCampaignId: string;
      platformObjective: string | null;
      status: "active" | "pending_review" | "paused" | "error" | "completed" | "cancelled" | "rejected";
    };
    AdCampaignsResponseDto: {
      campaigns: components['schemas']["AdCampaignDto"][];
      coverage: components['schemas']["AdCoverageDto"];
      pagination: components['schemas']["PaginationDto"];
    };
    AdCatalogDto: {
      id: string;
      name: string | null;
      productCount: number | null;
      vertical: string | null;
    };
    AdCatalogsResponseDto: {
      catalogs: components['schemas']["AdCatalogDto"][];
    };
    AdChainAdDto: {
      conversionDomain?: string;
      creative: components['schemas']["AdChainNewPostCreativeDto"];
      name: string;
    };
    AdChainAdSetDto: {
      attributionSpec?: Record<string, unknown>[];
      bidAmountMinorUnits?: number;
      bidStrategy?: "LOWEST_COST_WITHOUT_CAP" | "LOWEST_COST_WITH_BID_CAP" | "COST_CAP" | "LOWEST_COST_WITH_MIN_ROAS";
      billingEvent: "APP_INSTALLS" | "CLICKS" | "IMPRESSIONS" | "LINK_CLICKS" | "LISTING_INTERACTION" | "NONE" | "OFFER_CLAIMS" | "PAGE_LIKES" | "POST_ENGAGEMENT" | "PURCHASE" | "THRUPLAY";
      dailyBudgetMinorUnits?: number;
      destinationType?: "APP" | "APPLINKS_AUTOMATIC" | "FACEBOOK" | "FACEBOOK_LIVE" | "FACEBOOK_PAGE" | "IMAGINE" | "INSTAGRAM_DIRECT" | "INSTAGRAM_LIVE" | "INSTAGRAM_PROFILE" | "INSTAGRAM_PROFILE_AND_FACEBOOK_PAGE" | "MESSAGING_INSTAGRAM_DIRECT_MESSENGER" | "MESSAGING_INSTAGRAM_DIRECT_MESSENGER_WHATSAPP" | "MESSAGING_INSTAGRAM_DIRECT_WHATSAPP" | "MESSAGING_MESSENGER_WHATSAPP" | "MESSENGER" | "ON_AD" | "ON_EVENT" | "ON_PAGE" | "ON_POST" | "ON_VIDEO" | "PHONE_CALL" | "SHOP_AUTOMATIC" | "WEBSITE" | "WHATSAPP";
      endTime?: string;
      lifetimeBudgetMinorUnits?: number;
      name: string;
      optimizationGoal: "ADVERTISER_SILOED_VALUE" | "AD_RECALL_LIFT" | "APP_INSTALLS" | "APP_INSTALLS_AND_OFFSITE_CONVERSIONS" | "AUTOMATIC_OBJECTIVE" | "CONVERSATIONS" | "DERIVED_EVENTS" | "ENGAGED_PAGE_VIEWS" | "ENGAGED_USERS" | "EVENT_RESPONSES" | "IMPRESSIONS" | "IN_APP_VALUE" | "LANDING_PAGE_VIEWS" | "LEAD_GENERATION" | "LINK_CLICKS" | "MEANINGFUL_CALL_ATTEMPT" | "MESSAGING_APPOINTMENT_CONVERSION" | "MESSAGING_DEEP_CONVERSATION_AND_FOLLOW" | "MESSAGING_PURCHASE_CONVERSION" | "NONE" | "OFFSITE_CONVERSIONS" | "PAGE_LIKES" | "POST_ENGAGEMENT" | "PROFILE_AND_PAGE_ENGAGEMENT" | "PROFILE_VISIT" | "QUALITY_CALL" | "QUALITY_LEAD" | "REACH" | "REMINDERS_SET" | "SUBSCRIBERS" | "THRUPLAY" | "VALUE" | "VISIT_INSTAGRAM_PROFILE";
      promotedObject?: components['schemas']["AdChainPromotedObjectDto"];
      rfPredictionId?: string;
      startTime?: string;
      targeting: Record<string, unknown>;
    };
    AdChainBoostAdDto: {
      conversionDomain?: string;
      creative: components['schemas']["AdChainExistingPostCreativeDto"];
      name: string;
    };
    AdChainCampaignDto: {
      buyingType?: "AUCTION" | "RESERVED";
      goal: "engagement" | "page_likes" | "traffic" | "awareness" | "lead_generation" | "lead_conversion" | "conversions" | "app_promotion" | "catalog_sales";
      name: string;
      specialAdCategories?: Array<"HOUSING" | "EMPLOYMENT" | "CREDIT" | "ISSUES_ELECTIONS_POLITICS" | "FINANCIAL_PRODUCTS_SERVICES" | "ONLINE_GAMBLING_AND_GAMING">;
      specialAdCategoryCountries?: string[];
    };
    AdChainCreativeCardDto: {
      callToAction?: "LEARN_MORE" | "SHOP_NOW" | "SIGN_UP" | "BOOK_TRAVEL" | "CONTACT_US" | "DOWNLOAD" | "GET_OFFER" | "GET_QUOTE" | "SUBSCRIBE" | "WATCH_MORE" | "ADD_TO_CART" | "APPLY_NOW" | "BOOK_NOW" | "BUY_TICKETS" | "DONATE" | "DONATE_NOW" | "GET_DIRECTIONS" | "GET_SHOWTIMES" | "LISTEN_NOW" | "ORDER_NOW" | "PLAY_GAME" | "REQUEST_TIME" | "SEE_MENU" | "START_ORDER" | "INSTALL_MOBILE_APP" | "USE_APP" | "REGISTER" | "JOIN" | "ATTEND" | "REQUEST_DEMO" | "VIEW_QUOTE" | "APPLY" | "SEE_MORE" | "BUY_NOW" | "WHATSAPP_MESSAGE" | "MESSAGE_PAGE" | "CALL_NOW";
      description?: string;
      headline?: string;
      imageHash?: string;
      imageUrl?: string;
      linkUrl: string;
    };
    AdChainExistingPostCreativeDto: {
      name?: string;
      objectStoryId: string;
      urlTags?: string;
    };
    AdChainNewPostCreativeDto: {
      appDestination?: "WHATSAPP" | "MESSENGER";
      body: string;
      callToAction: "LEARN_MORE" | "SHOP_NOW" | "SIGN_UP" | "BOOK_TRAVEL" | "CONTACT_US" | "DOWNLOAD" | "GET_OFFER" | "GET_QUOTE" | "SUBSCRIBE" | "WATCH_MORE" | "ADD_TO_CART" | "APPLY_NOW" | "BOOK_NOW" | "BUY_TICKETS" | "DONATE" | "DONATE_NOW" | "GET_DIRECTIONS" | "GET_SHOWTIMES" | "LISTEN_NOW" | "ORDER_NOW" | "PLAY_GAME" | "REQUEST_TIME" | "SEE_MENU" | "START_ORDER" | "INSTALL_MOBILE_APP" | "USE_APP" | "REGISTER" | "JOIN" | "ATTEND" | "REQUEST_DEMO" | "VIEW_QUOTE" | "APPLY" | "SEE_MORE" | "BUY_NOW" | "WHATSAPP_MESSAGE" | "MESSAGE_PAGE" | "CALL_NOW";
      cards?: components['schemas']["AdChainCreativeCardDto"][];
      description?: string;
      headline: string;
      imageHash?: string;
      imageUrl?: string;
      linkUrl: string;
      name?: string;
      phoneNumber?: string;
      urlTags?: string;
      welcomeMessage?: components['schemas']["AdChainWelcomeMessageDto"];
    };
    AdChainPromotedObjectDto: {
      applicationId?: string;
      customConversionId?: string;
      customEventStr?: string;
      customEventType?: string;
      objectStoreUrl?: string;
      offlineConversionDataSetId?: string;
      pageId?: string;
      pixelId?: string;
      productCatalogId?: string;
      productSetId?: string;
      whatsappPhoneNumber?: string;
    };
    AdChainResponseDto: {
      adAccountId: string;
      adIds: string[];
      adSetId: string;
      campaignId: string;
      creativeIds: string[];
      status: "ACTIVE" | "PAUSED";
    };
    AdChainWelcomeMessageDto: {
      prefillText: string;
      text: string;
    };
    AdChangeDiffDto: {
      after: string | number | boolean | Array<string | number | Record<string, unknown>> | null;
      before: Record<string, unknown> | null;
      beforeAvailable: boolean;
      field: string;
    };
    AdChangeDto: {
      accountId: string;
      adAccountId: string;
      body: Record<string, unknown>;
      confirmedBy: string | null;
      createdAt: string;
      createdBy: string;
      creates?: boolean;
      diff: components['schemas']["AdChangeDiffDto"][];
      error?: components['schemas']["AdChangeErrorDto"];
      finishedAt: string | null;
      id: string;
      platform: string;
      request: components['schemas']["AdChangeRequestDto"];
      restaged?: boolean;
      result?: Record<string, unknown>;
      status: "staged" | "confirming" | "confirmed" | "failed";
      targetId: string | null;
      targetName: string | null;
      type: "operation";
    };
    AdChangeErrorDto: {
      code: string;
      details?: Record<string, unknown>;
      message: string | null;
    };
    AdChangeListDto: {
      changes: components['schemas']["AdChangeSummaryDto"][];
      nextCursor: string | null;
    };
    AdChangeRequestDto: {
      method: "POST" | "PUT" | "PATCH" | "DELETE";
      operation: "createAdLabel" | "updateAdLabel" | "removeAdLabel" | "attachAdLabel" | "detachAdLabel" | "createAdNegativeKeywordList" | "updateAdNegativeKeywordList" | "deleteAdNegativeKeywordList" | "replaceAdNegativeKeywordListKeywords" | "editAdNegativeKeywordListKeywords" | "addAccountCallouts" | "updateAccountCallouts" | "removeAccountCallout" | "addAccountSitelinks" | "updateAccountSitelinks" | "removeAccountSitelink" | "addAccountStructuredSnippets" | "updateAccountStructuredSnippets" | "removeAccountStructuredSnippet" | "addAccountCallAssets" | "updateAccountCallAssets" | "removeAccountCallAsset" | "createAdSet" | "updateCampaignTargeting" | "updateGoogleAssetGroup" | "removeGoogleAssetGroup" | "createConversionAction" | "updateConversionAction" | "createCustomConversionGoal" | "updateCustomConversionGoal" | "removeCustomConversionGoal" | "createGoogleAssetGroup" | "editGoogleAssetGroupAssets" | "replaceGoogleListingGroupFilters" | "inviteAdAccountToManager" | "updateAdAccountManagerLink" | "inviteAdAccountUser" | "revokeAdAccountUserInvitation" | "withdrawAdAccountUserInvitationApproval" | "createBidStrategy" | "updateBidStrategy" | "updateAdConversionGoals" | "updateCampaignConversionGoals" | "applyGoogleRecommendations" | "createSharedBudget" | "dismissGoogleRecommendations" | "addAdKeywords" | "updateAdKeyword" | "removeAdKeyword" | "replaceCampaignNegativeKeywords" | "editCampaignNegativeKeywords" | "replaceCampaignNegativeKeywordLists" | "editCampaignNegativeKeywordLists" | "updateCampaignAdSchedule" | "updateCampaignAssets" | "updateAdGroupAssets" | "removeCampaignAssets" | "removeAdGroupAssets" | "attachAdGroupAssets";
      params: Record<string, unknown>;
      path: string;
      query: Record<string, unknown>;
    };
    AdChangeRequestSummaryDto: {
      method: "POST" | "PUT" | "PATCH" | "DELETE";
      operation: "createAdLabel" | "updateAdLabel" | "removeAdLabel" | "attachAdLabel" | "detachAdLabel" | "createAdNegativeKeywordList" | "updateAdNegativeKeywordList" | "deleteAdNegativeKeywordList" | "replaceAdNegativeKeywordListKeywords" | "editAdNegativeKeywordListKeywords" | "addAccountCallouts" | "updateAccountCallouts" | "removeAccountCallout" | "addAccountSitelinks" | "updateAccountSitelinks" | "removeAccountSitelink" | "addAccountStructuredSnippets" | "updateAccountStructuredSnippets" | "removeAccountStructuredSnippet" | "addAccountCallAssets" | "updateAccountCallAssets" | "removeAccountCallAsset" | "createAdSet" | "updateCampaignTargeting" | "updateGoogleAssetGroup" | "removeGoogleAssetGroup" | "createConversionAction" | "updateConversionAction" | "createCustomConversionGoal" | "updateCustomConversionGoal" | "removeCustomConversionGoal" | "createGoogleAssetGroup" | "editGoogleAssetGroupAssets" | "replaceGoogleListingGroupFilters" | "inviteAdAccountToManager" | "updateAdAccountManagerLink" | "inviteAdAccountUser" | "revokeAdAccountUserInvitation" | "withdrawAdAccountUserInvitationApproval" | "createBidStrategy" | "updateBidStrategy" | "updateAdConversionGoals" | "updateCampaignConversionGoals" | "applyGoogleRecommendations" | "createSharedBudget" | "dismissGoogleRecommendations" | "addAdKeywords" | "updateAdKeyword" | "removeAdKeyword" | "replaceCampaignNegativeKeywords" | "editCampaignNegativeKeywords" | "replaceCampaignNegativeKeywordLists" | "editCampaignNegativeKeywordLists" | "updateCampaignAdSchedule" | "updateCampaignAssets" | "updateAdGroupAssets" | "removeCampaignAssets" | "removeAdGroupAssets" | "attachAdGroupAssets";
      path: string;
    };
    AdChangeResponseDto: {
      change: components['schemas']["AdChangeDto"];
    };
    AdChangeSummaryDto: {
      accountId: string;
      adAccountId: string;
      createdAt: string;
      createdBy: string;
      creates: boolean;
      error?: components['schemas']["AdChangeErrorDto"];
      id: string;
      platform: string;
      request: components['schemas']["AdChangeRequestSummaryDto"];
      status: "staged" | "failed";
      targetId: string | null;
      targetName: string | null;
      type: "operation";
    };
    AdCommentActionResponseDto: {
      commentId: string;
      hidden?: boolean;
      status: "success";
    };
    AdCommentDto: {
      authorId: string | null;
      authorName: string | null;
      canDelete?: boolean;
      canReply?: boolean;
      createdAt: string | null;
      hidden?: boolean;
      id: string;
      likeCount: number | null;
      parentId?: string | null;
      replyCount: number | null;
      text: string | null;
    };
    AdCommentHideRequestDto: {
      hidden: boolean;
    };
    AdCommentReplyRequestDto: {
      text: string;
    };
    AdCommentsMetaDto: {
      accountId?: string;
      effectiveStoryId: string | null;
      facebookAccountId: string | null;
      instagramAccountId: string | null;
      instagramPermalink: string | null;
      instagramUserId: string | null;
      placement: "facebook" | "instagram" | null;
      platform?: "tiktok";
      platformAdId: string;
      since?: string;
      tiktokItemId?: string | null;
      until?: string;
    };
    AdCommentsPaginationDto: {
      cursor: string | null;
      hasMore: boolean;
    };
    AdCommentsResponseDto: {
      comments: components['schemas']["AdCommentDto"][];
      meta: components['schemas']["AdCommentsMetaDto"];
      pagination: components['schemas']["AdCommentsPaginationDto"];
    };
    AdConversionAppDataDto: {
      advertiserTrackingEnabled: boolean;
      applicationTrackingEnabled?: boolean;
      extInfo: string[];
    };
    AdConversionAssociationBatchRequestDto: {
      accountId: string;
      adAccountId: string;
      campaignIds: string[];
    };
    AdConversionClickIdsDto: {
      fbc?: string;
      fbp?: string;
    };
    AdConversionConsentDto: {
      adPersonalization?: "GRANTED" | "DENIED";
      adUserData?: "GRANTED" | "DENIED";
    };
    AdConversionEventDto: {
      actionSource?: "web" | "app" | "offline" | "crm" | "phone_call" | "system_generated" | "business_messaging";
      appData?: components['schemas']["AdConversionAppDataDto"];
      currency?: "AED" | "AFN" | "ALL" | "AMD" | "AOA" | "ARS" | "AUD" | "AWG" | "AZN" | "BAM" | "BBD" | "BDT" | "BHD" | "BIF" | "BMD" | "BND" | "BOB" | "BOV" | "BRL" | "BSD" | "BTN" | "BWP" | "BYN" | "BZD" | "CAD" | "CDF" | "CHE" | "CHF" | "CHW" | "CLF" | "CLP" | "CNY" | "COP" | "COU" | "CRC" | "CUP" | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EGP" | "ERN" | "ETB" | "EUR" | "FJD" | "FKP" | "GBP" | "GEL" | "GHS" | "GIP" | "GMD" | "GNF" | "GTQ" | "GYD" | "HKD" | "HNL" | "HTG" | "HUF" | "IDR" | "ILS" | "INR" | "IQD" | "IRR" | "ISK" | "JMD" | "JOD" | "JPY" | "KES" | "KGS" | "KHR" | "KMF" | "KPW" | "KRW" | "KWD" | "KYD" | "KZT" | "LAK" | "LBP" | "LKR" | "LRD" | "LSL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MNT" | "MOP" | "MRU" | "MUR" | "MVR" | "MWK" | "MXN" | "MXV" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR" | "NZD" | "OMR" | "PAB" | "PEN" | "PGK" | "PHP" | "PKR" | "PLN" | "PYG" | "QAR" | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SBD" | "SCR" | "SDG" | "SEK" | "SGD" | "SHP" | "SLE" | "SOS" | "SRD" | "SSP" | "STN" | "SVC" | "SYP" | "SZL" | "THB" | "TJS" | "TMT" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH" | "UGX" | "USD" | "USN" | "UYI" | "UYU" | "UYW" | "UZS" | "VED" | "VES" | "VND" | "VUV" | "WST" | "XAD" | "XAF" | "XAG" | "XAU" | "XBA" | "XBB" | "XBC" | "XBD" | "XCD" | "XCG" | "XDR" | "XOF" | "XPD" | "XPF" | "XPT" | "XSU" | "XTS" | "XUA" | "XXX" | "YER" | "ZAR" | "ZMW" | "ZWG";
      eventId: string;
      eventName: string;
      eventTime: number;
      items?: components['schemas']["AdConversionItemDto"][];
      platformData?: Record<string, unknown>;
      sourceUrl?: string;
      user: components['schemas']["AdConversionUserDto"];
      value?: number;
    };
    AdConversionFailureDto: {
      code?: string | number;
      eventId?: string;
      eventIndex: number;
      message: string;
    };
    AdConversionItemDto: {
      category?: string;
      id: string;
      name?: string;
      price?: number;
      quantity?: number;
    };
    AdConversionUserDto: {
      city?: string;
      clickIds?: components['schemas']["AdConversionClickIdsDto"];
      country?: string;
      dob?: string;
      email?: string;
      externalId?: string;
      firstName?: string;
      gender?: string;
      ipAddress?: string;
      lastName?: string;
      leadId?: string;
      phone?: string;
      state?: string;
      userAgent?: string;
      zip?: string;
    };
    AdConversionsQualityMatchKeyDto: {
      coveragePercentage: number;
      identifier: string;
    };
    AdConversionsQualityResponseDto: {
      platform: "metaads" | "pinterestads" | "snapchatads";
      rows: components['schemas']["AdConversionsQualityRowDto"][];
    };
    AdConversionsQualityRowDto: {
      compositeScore: number;
      eventCoveragePercentage: number;
      eventName: string;
      matchKeys: components['schemas']["AdConversionsQualityMatchKeyDto"][];
    };
    AdCoverageDto: {
      complete: boolean;
      requestedFrom: string;
      requestedTo: string;
      syncedFrom: string | null;
      syncedTo: string | null;
    };
    AdCreativeCardDto: {
      callToAction?: "LEARN_MORE" | "SHOP_NOW" | "SIGN_UP" | "BOOK_TRAVEL" | "CONTACT_US" | "DOWNLOAD" | "GET_OFFER" | "GET_QUOTE" | "SUBSCRIBE" | "WATCH_MORE" | "ADD_TO_CART" | "APPLY_NOW" | "BOOK_NOW" | "BUY_TICKETS" | "DONATE" | "DONATE_NOW" | "GET_DIRECTIONS" | "GET_SHOWTIMES" | "LISTEN_NOW" | "ORDER_NOW" | "PLAY_GAME" | "REQUEST_TIME" | "SEE_MENU" | "START_ORDER" | "INSTALL_MOBILE_APP" | "USE_APP" | "REGISTER" | "JOIN" | "ATTEND" | "REQUEST_DEMO" | "VIEW_QUOTE" | "APPLY" | "SEE_MORE" | "BUY_NOW" | "WHATSAPP_MESSAGE" | "MESSAGE_PAGE" | "CALL_NOW";
      description?: string;
      headline?: string;
      imageHash?: string;
      imageUrl?: string;
      linkUrl: string;
    };
    AdCreativeResponseDto: {
      creative: Record<string, unknown>;
    };
    AdCreativesPagingDto: {
      after: string | null;
    };
    AdDailyMetricsPointDto: {
      date: string;
      metrics: components['schemas']["AdMetricsDto"];
    };
    AdDsaDefaultsDto: {
      beneficiary: string | null;
      payor: string | null;
    };
    AdDsaDefaultsResponseDto: {
      adAccountId: string;
      dsaDefaults: components['schemas']["AdDsaDefaultsDto"];
    };
    AdDsaRecommendationsResponseDto: {
      adAccountId: string;
      recommendations: string[];
    };
    AdDto: {
      accountId: string;
      adSetName: string | null;
      adType: "boost" | "standalone";
      bidAmountMinorUnits: number | null;
      bidStrategy: string | null;
      campaignName: string | null;
      configuredStatus: string | null;
      creativeType: "carousel" | "video" | "document" | "image" | null;
      currency: string | null;
      effectiveInstagramMediaId: string | null;
      effectiveObjectStoryId: string | null;
      goal: string | null;
      id: string;
      isExternal: boolean;
      lastSyncedAt: string | null;
      metrics: components['schemas']["AdMetricsDto"];
      name: string;
      optimizationGoal: string | null;
      platform: string;
      platformAdAccountId: string;
      platformAdId: string;
      platformAdSetId: string | null;
      platformCampaignId: string | null;
      platformCreatedAt: string | null;
      platformObjective: string | null;
      rejectionReason: string | null;
      reviewStatus: string | null;
      status: "active" | "paused" | "pending_review" | "rejected" | "completed" | "cancelled" | "error";
    };
    AdEngagementCountsDto: {
      comments: number;
      linkClicks: number;
      pageEngagement: number;
      pageLikes: number;
      postEngagement: number;
      reactions: number;
      saves: number;
      shares: number;
      videoViews: number;
    };
    AdExcludedLocationsDto: {
      cities?: components['schemas']["AdTargetingEntityDto"][];
      countries?: string[];
      customLocations?: Record<string, unknown>[];
      neighborhoods?: components['schemas']["AdTargetingEntityDto"][];
      places?: components['schemas']["AdTargetingEntityDto"][];
      regions?: components['schemas']["AdTargetingEntityDto"][];
      zips?: components['schemas']["AdTargetingEntityDto"][];
    };
    AdFunnelCountsDto: {
      appInstalls: number;
      cartAdds: number;
      checkoutsInitiated: number;
      contentViews: number;
      landingPageViews: number;
      leads: number;
      messagingConversationsStarted: number;
      messagingFirstReplies: number;
      paymentInfoAdds: number;
      purchases: number;
      registrationsCompleted: number;
      searches: number;
      wishlistAdds: number;
    };
    AdHighDemandPeriodsResponseDto: {
      data: Record<string, unknown>[];
      objectId: string;
      paging: components['schemas']["AdAccountScopedPagingDto"];
    };
    AdImagesPagingDto: {
      after: string | null;
    };
    AdInsightsPagingDto: {
      after: string | null;
    };
    AdInsightsReportResponseDto: {
      data?: Record<string, unknown>[];
      dateStart: string | null;
      dateStop: string | null;
      paging: components['schemas']["AdInsightsPagingDto"];
      percentCompletion: number | null;
      reportRunId: string;
      status: string;
    };
    AdInterestDto: {
      category: string;
      id: string;
      name: string;
    };
    AdInterestsResponseDto: {
      interests: components['schemas']["AdInterestDto"][];
    };
    AdLabelsResponseDto: {
      adAccountId: string;
      data: Record<string, unknown>[];
      paging: components['schemas']["AdAccountScopedPagingDto"];
    };
    AdLeadFormQuestionDto: {
      inline_context?: string;
      key?: string;
      label?: string;
      options?: components['schemas']["AdLeadFormQuestionOptionDto"][];
      type: string;
    };
    AdLeadFormQuestionOptionDto: {
      key?: string;
      value?: string;
    };
    AdLeadFormResponseDto: {
      form: Record<string, unknown>;
    };
    AdLeadFormsPaginationDto: {
      cursor: string | null;
      hasMore: boolean;
    };
    AdMediaItemDto: {
      index?: number;
      length?: number;
      thumbnailUrl?: string;
      type: "image" | "video";
      url: string;
      videoId?: string;
    };
    AdMediaResponseDto: {
      adId: string;
      media: components['schemas']["AdMediaItemDto"][];
      platform: "facebook";
    };
    AdMetricsDayDto: {
      actionValues: Record<string, number>;
      actions: Record<string, number>;
      clicks: number;
      conversions: number;
      costPerAction: Record<string, number>;
      costPerConversion: number;
      costPerFollow: number | null;
      costPerThruplay: number;
      cpc: number;
      cpm: number;
      ctr: number;
      date: string;
      engagement: number;
      engagementBreakdown: components['schemas']["AdEngagementCountsDto"];
      follows: number;
      funnel: components['schemas']["AdFunnelCountsDto"];
      impressions: number;
      purchaseValue: number;
      roas: number;
      spend: number;
      video30SecWatchedActions: number;
      videoAvgTimeWatchedActions: number;
      videoAvgTimeWatchedSeconds: number;
      videoP100WatchedActions: number;
      videoP25WatchedActions: number;
      videoP50WatchedActions: number;
      videoP75WatchedActions: number;
      videoP95WatchedActions: number;
      videoPlayActions: number;
      videoThruplayWatchedActions: number;
    };
    AdMetricsDto: {
      actionValues: Record<string, number>;
      actions: Record<string, number>;
      clicks: number;
      conversions: number;
      costPerAction: Record<string, number>;
      costPerConversion: number;
      costPerFollow: number | null;
      costPerThruplay: number;
      cpc: number;
      cpm: number;
      ctr: number;
      engagement: number;
      engagementBreakdown: components['schemas']["AdEngagementCountsDto"];
      follows: number;
      funnel: components['schemas']["AdFunnelCountsDto"];
      impressions: number;
      purchaseValue: number;
      roas: number;
      spend: number;
      video30SecWatchedActions: number;
      videoAvgTimeWatchedActions: number;
      videoAvgTimeWatchedSeconds: number;
      videoP100WatchedActions: number;
      videoP25WatchedActions: number;
      videoP50WatchedActions: number;
      videoP75WatchedActions: number;
      videoP95WatchedActions: number;
      videoPlayActions: number;
      videoThruplayWatchedActions: number;
    };
    AdMetricsMetaDto: {
      backfillPending: boolean;
      fromDate: string;
      missingIds: string[];
      stale: boolean;
      staleSince: string | null;
      toDate: string;
    };
    AdMetricsResponseDto: {
      data: components['schemas']["AdMetricsRowDto"][];
      meta: components['schemas']["AdMetricsMetaDto"];
    };
    AdMetricsRowDto: {
      adId: string;
      currency: string;
      daily?: components['schemas']["AdMetricsDayDto"][];
      name: string;
      platform: string;
      status: string;
      summary: components['schemas']["AdMetricsSummaryDto"];
    };
    AdMetricsSummaryDto: {
      actionValues: Record<string, number>;
      actions: Record<string, number>;
      clicks: number;
      conversions: number;
      costPerAction: Record<string, number>;
      costPerConversion: number;
      costPerFollow: number | null;
      costPerThruplay: number;
      cpc: number;
      cpm: number;
      ctr: number;
      engagement: number;
      engagementBreakdown: components['schemas']["AdEngagementCountsDto"];
      follows: number;
      funnel: components['schemas']["AdFunnelCountsDto"];
      impressions: number;
      lastSyncedAt: string | null;
      purchaseValue: number;
      roas: number;
      spend: number;
      video30SecWatchedActions: number;
      videoAvgTimeWatchedActions: number;
      videoAvgTimeWatchedSeconds: number;
      videoP100WatchedActions: number;
      videoP25WatchedActions: number;
      videoP50WatchedActions: number;
      videoP75WatchedActions: number;
      videoP95WatchedActions: number;
      videoPlayActions: number;
      videoThruplayWatchedActions: number;
    };
    AdPresetDto: {
      destination: "whatsapp";
      linkedBy: "page";
      optimizationGoal: "CONVERSATIONS";
      preset: "click_to_whatsapp";
      supportedOptimizationGoals: Array<"CONVERSATIONS" | "OFFSITE_CONVERSIONS">;
      whatsappPhoneNumber: string;
    };
    AdPresetListDto: {
      presets: components['schemas']["AdPresetDto"][];
    };
    AdPreviewItemDto: {
      format: string;
      html: string | null;
    };
    AdPreviewResponseDto: {
      adId: string;
      previews: components['schemas']["AdPreviewItemDto"][];
    };
    AdProductSetDto: {
      id: string;
      name: string | null;
      productCount: number | null;
    };
    AdProductSetsResponseDto: {
      productSets: components['schemas']["AdProductSetDto"][];
    };
    AdReachEstimateResponseDto: {
      available: boolean;
      currency: string | null;
      daily: number | null;
      estimateReady: boolean | null;
      lower: number | null;
      upper: number | null;
    };
    AdResponseDto: {
      ad: components['schemas']["AdDto"];
      coverage: components['schemas']["AdCoverageDto"];
    };
    AdReviewFeedbackDto: {
      global: Record<string, string>;
      placementSpecific: Record<string, Record<string, string>>;
    };
    AdReviewRejectionDto: {
      content: Record<string, unknown> | null;
      forbiddenAges: string[];
      forbiddenLocations: string[];
      forbiddenPlacements: string[];
      reasons: string[];
      suggestion: string | null;
    };
    AdReviewResponseDto: {
      adId: string | null;
      platform: string;
      platformAdId: string;
      review: components['schemas']["AdReviewVerdictDto"];
      synced: boolean;
    };
    AdReviewVerdictDto: {
      adReviewFeedback?: components['schemas']["MetaAdReviewFeedbackDto"];
      approved: boolean | null;
      forbiddenAges: string[];
      forbiddenLocations: string[];
      forbiddenOperatingSystems: string[];
      forbiddenPlacements: string[];
      issues: Record<string, unknown>[];
      readAt: string;
      rejections: components['schemas']["AdReviewRejectionDto"][];
      reviewFeedback: components['schemas']["AdReviewFeedbackDto"];
      reviewStatus: string | null;
    };
    AdRollAdsCredentialsRequestDto: {
      accessToken: string;
      advertisableEid: string;
      name?: string;
      pixelEid: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    AdRollAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      advertisableEid: string;
      pixelEid: string;
      redirectUrl?: string;
    };
    AdRuleActivityDto: {
      accountId: string;
      adAccountId: string;
      currency: string | null;
      id: string;
      level: "campaign" | "adset" | "ad";
      newBidAmount: number | null;
      newDailyBudget: number | null;
      newName: string | null;
      newTarget: number | null;
      objectId: string;
      objectName: string | null;
      platform: string;
      previousBidAmount: number | null;
      previousDailyBudget: number | null;
      previousName: string | null;
      previousTarget: number | null;
      ranAt: string;
      reason: string | null;
      ruleId: string;
      ruleName: string;
      status: "done" | "skipped" | "failed";
      targetMetric: string | null;
      type: "pause" | "activate" | "adjust_budget" | "edit_name";
    };
    AdRuleActivityListDto: {
      activity: components['schemas']["AdRuleActivityDto"][];
      nextCursor: string | null;
    };
    AdRuleAlertDto: {
      consecutiveMatches: number;
      id: string;
      lastEvaluatedAt: string;
      lastMatchedAt: string;
      objectId: string;
      openedAt: string | null;
      resolvedAt: string | null;
      resolvedReason: string | null;
      ruleId?: string;
      severity: "warning" | "critical" | null;
      state: "pending" | "open" | "resolved";
    };
    AdRuleAlertListDto: {
      alerts: components['schemas']["AdRuleAlertDto"][];
      nextCursor: string | null;
    };
    AdRuleDeletedDto: {
      success: boolean;
    };
    AdRuleDto: {
      accountId: string;
      actions: Record<string, unknown>[];
      adAccountId: string;
      campaignIds: string[] | null;
      conditions: Record<string, unknown>;
      cooldownMinutes: number;
      createdAt: string;
      enabled: boolean;
      filters: Record<string, unknown>[];
      groups: Record<string, unknown>[] | null;
      id: string;
      lastRunAt: string | null;
      level: "campaign" | "adset" | "ad";
      lifecycle: Record<string, unknown> | null;
      name: string;
      nextRunAt: string | null;
      platform: string;
      schedule: components['schemas']["AdRuleScheduleDto"];
      updatedAt: string;
    };
    AdRuleEvaluationDto: {
      currency: string | null;
      evaluatedAt: string;
      groups: Record<string, unknown>[] | null;
      hourlyThrough: string | null;
      matched: number;
      objects: components['schemas']["AdRuleObjectDto"][];
      timezone: string;
      timezoneAssumed: boolean;
      today: string;
    };
    AdRuleHourlyWindowsDto: {
      hourlyWindows: boolean;
    };
    AdRuleListDto: {
      rules: components['schemas']["AdRuleDto"][];
    };
    AdRuleObjectDto: {
      campaignId: string | null;
      conditions: Record<string, unknown>[];
      id: string;
      matched: boolean;
      name: string;
    };
    AdRuleResponseDto: {
      rule: components['schemas']["AdRuleDto"];
    };
    AdRuleRunDto: {
      actedObjectIds: string[];
      error: string | null;
      evaluation: Record<string, unknown> | null;
      id: string;
      objectsEvaluated: number;
      outcome: "triggered" | "cooldown" | "daily_limit" | "no_match" | "failed" | "paused";
      ranAt: string;
    };
    AdRuleRunListDto: {
      runs: components['schemas']["AdRuleRunDto"][];
    };
    AdRuleScheduleDto: {
      endsAt?: string | null;
      everyMinutes?: 15 | 30 | 60 | 180 | 360 | 720 | 1440 | null;
      quietHours?: Record<string, unknown> | null;
      startsAt?: string | null;
      times?: Record<string, unknown>[] | null;
    };
    AdRuleTemplateListDto: {
      templates: Record<string, unknown>[];
    };
    AdRuleUndoDto: {
      id: string;
      reason: string | null;
      status: "applied" | "skipped" | "unknown";
    };
    AdRuleUndoResponseDto: {
      undo: components['schemas']["AdRuleUndoDto"];
    };
    AdSelectedMetricsDayDto: {
      actionValues?: Record<string, number>;
      actions?: Record<string, number>;
      clicks?: number;
      conversions?: number;
      costPerAction?: Record<string, number>;
      costPerConversion?: number;
      costPerFollow?: number | null;
      costPerThruplay?: number;
      cpc?: number;
      cpm?: number;
      ctr?: number;
      date: string;
      engagement?: number;
      engagementBreakdown?: components['schemas']["AdEngagementCountsDto"];
      follows?: number;
      funnel?: components['schemas']["AdFunnelCountsDto"];
      impressions?: number;
      purchaseValue?: number;
      roas?: number;
      spend?: number;
      video30SecWatchedActions?: number;
      videoAvgTimeWatchedActions?: number;
      videoAvgTimeWatchedSeconds?: number;
      videoP100WatchedActions?: number;
      videoP25WatchedActions?: number;
      videoP50WatchedActions?: number;
      videoP75WatchedActions?: number;
      videoP95WatchedActions?: number;
      videoPlayActions?: number;
      videoThruplayWatchedActions?: number;
    };
    AdSelectedMetricsDto: {
      actionValues?: Record<string, number>;
      actions?: Record<string, number>;
      clicks?: number;
      conversions?: number;
      costPerAction?: Record<string, number>;
      costPerConversion?: number;
      costPerFollow?: number | null;
      costPerThruplay?: number;
      cpc?: number;
      cpm?: number;
      ctr?: number;
      engagement?: number;
      engagementBreakdown?: components['schemas']["AdEngagementCountsDto"];
      follows?: number;
      funnel?: components['schemas']["AdFunnelCountsDto"];
      impressions?: number;
      purchaseValue?: number;
      roas?: number;
      spend?: number;
      video30SecWatchedActions?: number;
      videoAvgTimeWatchedActions?: number;
      videoAvgTimeWatchedSeconds?: number;
      videoP100WatchedActions?: number;
      videoP25WatchedActions?: number;
      videoP50WatchedActions?: number;
      videoP75WatchedActions?: number;
      videoP95WatchedActions?: number;
      videoPlayActions?: number;
      videoThruplayWatchedActions?: number;
    };
    AdSetBudgetDto: {
      amount: number;
      type: "daily" | "lifetime";
    };
    AdSetCreativeRefDto: {
      creative: Record<string, unknown> | null;
      platformAdId: string;
      status: string;
    };
    AdSetDetailsResponseDto: {
      adSet: Record<string, unknown>;
    };
    AdSetMetricsResponseDto: {
      data: components['schemas']["AdSetMetricsRowDto"][];
      meta: components['schemas']["MetricsMetaDto"];
      pagination: components['schemas']["PlatformQueryPaginationDto"];
    };
    AdSetMetricsRowDto: {
      adAccountId: string;
      adSetId: string;
      campaignId: string | null;
      currency: string;
      daily?: components['schemas']["AdSelectedMetricsDayDto"][];
      metrics: components['schemas']["AdSelectedMetricsDto"];
      name: string | null;
      platform: string;
    };
    AdSetPlatformSpecificDataDto: {
      billingEvent?: "APP_INSTALLS" | "CLICKS" | "IMPRESSIONS" | "LINK_CLICKS" | "LISTING_INTERACTION" | "NONE" | "OFFER_CLAIMS" | "PAGE_LIKES" | "POST_ENGAGEMENT" | "PURCHASE" | "THRUPLAY";
      endDate?: string;
      optimizationGoal?: "ADVERTISER_SILOED_VALUE" | "AD_RECALL_LIFT" | "APP_INSTALLS" | "APP_INSTALLS_AND_OFFSITE_CONVERSIONS" | "AUTOMATIC_OBJECTIVE" | "CONVERSATIONS" | "DERIVED_EVENTS" | "ENGAGED_PAGE_VIEWS" | "ENGAGED_USERS" | "EVENT_RESPONSES" | "IMPRESSIONS" | "IN_APP_VALUE" | "LANDING_PAGE_VIEWS" | "LEAD_GENERATION" | "LINK_CLICKS" | "MEANINGFUL_CALL_ATTEMPT" | "MESSAGING_APPOINTMENT_CONVERSION" | "MESSAGING_DEEP_CONVERSATION_AND_FOLLOW" | "MESSAGING_PURCHASE_CONVERSION" | "NONE" | "OFFSITE_CONVERSIONS" | "PAGE_LIKES" | "POST_ENGAGEMENT" | "PROFILE_AND_PAGE_ENGAGEMENT" | "PROFILE_VISIT" | "QUALITY_CALL" | "QUALITY_LEAD" | "REACH" | "REMINDERS_SET" | "SUBSCRIBERS" | "THRUPLAY" | "VALUE" | "VISIT_INSTAGRAM_PROFILE";
      promotedObject?: components['schemas']["AdSetPromotedObjectDto"];
      startDate?: string;
    };
    AdSetPromotedObjectDto: {
      applicationId?: string;
      customConversionId?: string;
      customEventStr?: string;
      customEventType?: string;
      objectStoreUrl?: string;
      offlineConversionDataSetId?: string;
      pageId?: string;
      pixelId?: string;
      productCatalogId?: string;
      productSetId?: string;
    };
    AdSetRankedAdListDto: {
      adSetId: string;
      ads: components['schemas']["RankedAdDto"][];
      sortBy: "spend" | "impressions" | "clicks" | "conversions" | "roas";
    };
    AdSetTargetingDto: {
      adSetId: string;
      creatives: components['schemas']["AdSetCreativeRefDto"][];
      endDate: string | null;
      startDate: string | null;
      targeting: components['schemas']["AdTargetingSpecDto"];
      unmappedTargeting: Record<string, unknown> | null;
    };
    AdStudiesResponseDto: {
      adAccountId: string;
      data: Record<string, unknown>[];
      paging: components['schemas']["AdAccountScopedPagingDto"];
    };
    AdTargetingEntityDto: {
      distanceUnit?: "mile" | "kilometer";
      key: string;
      name?: string;
      radius?: number;
    };
    AdTargetingInterestDto: {
      id: string;
      name?: string;
    };
    AdTargetingResultDto: {
      audienceSize: number | null;
      id: string;
      name: string;
      path: string[];
      type: string;
    };
    AdTargetingSearchResponseDto: {
      results: components['schemas']["AdTargetingResultDto"][];
    };
    AdTargetingSpecDto: {
      ageMax?: number;
      ageMin?: number;
      audienceExclude?: string[];
      audienceInclude?: string[];
      behaviors?: components['schemas']["AdTargetingInterestDto"][];
      cities?: components['schemas']["AdTargetingEntityDto"][];
      companySizes?: string[];
      countries?: string[];
      customLocations?: Record<string, unknown>[];
      excludedLocations?: components['schemas']["AdExcludedLocationsDto"];
      gender?: "all" | "male" | "female";
      incomeTier?: "top_5" | "top_10" | "top_10_25" | "top_25_50";
      industries?: string[];
      interests?: components['schemas']["AdTargetingInterestDto"][];
      jobFunctions?: string[];
      languages?: string[];
      metros?: components['schemas']["AdTargetingEntityDto"][];
      regions?: components['schemas']["AdTargetingEntityDto"][];
      seniorities?: string[];
      zips?: components['schemas']["AdTargetingEntityDto"][];
    };
    AdTrackingTagPairDto: {
      key: string;
      value: string;
    };
    AdTrackingTagsResponseDto: {
      adId: string;
      creativeId: string | null;
      level: "creative";
      platform: string;
      templateUrlSpec: Record<string, unknown> | null;
      urlTags: string | null;
    };
    AdTreeAdDto: {
      id: string;
      metrics: components['schemas']["AdMetricsDto"];
      name: string;
      platformAdId: string;
      status: "active" | "pending_review" | "paused" | "error" | "completed" | "cancelled" | "rejected";
    };
    AdTreeAdSetDto: {
      adCount: number;
      adSetName: string | null;
      ads: components['schemas']["AdTreeAdDto"][];
      metrics: components['schemas']["AdMetricsDto"];
      platformAdSetId: string;
      status: "active" | "pending_review" | "paused" | "error" | "completed" | "cancelled" | "rejected";
    };
    AdTreeCampaignDto: {
      accountId: string;
      adCount: number;
      adSetCount: number;
      adSets: components['schemas']["AdTreeAdSetDto"][];
      campaignName: string | null;
      currency: string | null;
      metrics: components['schemas']["AdMetricsDto"];
      platform: string;
      platformAdAccountId: string;
      platformCampaignId: string;
      platformObjective: string | null;
      status: "active" | "pending_review" | "paused" | "error" | "completed" | "cancelled" | "rejected";
    };
    AdTreeResponseDto: {
      campaigns: components['schemas']["AdTreeCampaignDto"][];
      coverage: components['schemas']["AdCoverageDto"];
      pagination: components['schemas']["PaginationDto"];
    };
    AdValueRuleCriterionDto: {
      criteriaType: "AGE" | "GENDER" | "OS_TYPE" | "DEVICE_PLATFORM" | "LOCATION" | "PLACEMENT" | "OMNI_CHANNEL" | "AUDIENCE_LABEL";
      criteriaValueTypes: string[];
      criteriaValues: string[];
      operator: "CONTAINS";
    };
    AdValueRuleDto: {
      adjustSign: "INCREASE" | "DECREASE";
      adjustValue: number;
      criteria: components['schemas']["AdValueRuleCriterionDto"][];
      id?: string;
      name: string;
      status?: string;
    };
    AdValueRuleSetDto: {
      name: string;
      rules: components['schemas']["AdValueRuleDto"][];
      valueRuleSetId: string;
    };
    AdValueRuleSetResponseDto: {
      valueRuleSet: components['schemas']["AdValueRuleSetDto"];
    };
    AdValueRuleSetsPagingDto: {
      after: string | null;
    };
    AdVideosPagingDto: {
      after: string | null;
    };
    AddBroadcastRecipientsDto: {
      contactIds?: string[];
      phones?: string[];
      useSegment?: boolean;
    };
    AddBroadcastRecipientsResponseDto: {
      added: number;
      errors: components['schemas']["BroadcastRecipientErrorDto"][];
      skipped: number;
      success: true;
      total: number;
    };
    AddConversationLabelDto: {
      accountId: string;
      labelId: string;
    };
    AddOrgMailboxDto: {
      email: string;
      name?: string;
    };
    AddSharedMailboxRequestDto: {
      accountId: string;
      address: string;
      displayName?: string;
    };
    AddonPlanDto: {
      billingPeriod?: "monthly" | "yearly";
      name?: string;
      quantity?: number;
    };
    AddonPriceDto: {
      monthlyPrice?: number;
      price?: number;
      priceId: string | null;
    };
    AddonSubscriptionDto: {
      cancelAt: string | null;
      cancelAtPeriodEnd: boolean;
      priceId: string;
      subscriptionId: string;
    };
    AdsActivityResponseDto: {
      adAccountId: string;
      data: Record<string, unknown>[];
      paging: components['schemas']["AdAccountScopedPagingDto"];
    };
    AdsAddonAccessDto: {
      ads: components['schemas']["AddonPriceDto"];
      appSumoTier: number | string | null;
      canAddToSubscription: boolean;
      hasAccess: boolean;
      inheritedFromRootUser: boolean;
      isAppSumoUser: boolean;
      plan: components['schemas']["AddonPlanDto"];
      reason?: "free_plan" | "appsumo_no_ads" | "no_ads";
      required: boolean;
      subscription: components['schemas']["AddonSubscriptionDto"] | null;
      trialAvailable: boolean;
    };
    AdsAlertCountsDto: {
      error: number;
      info: number;
      warning: number;
    };
    AdsAlertDismissedDto: {
      dismissed: boolean;
      dismissedUntil: string;
      id: string;
    };
    AdsAlertDto: {
      accountId?: string;
      adId?: string;
      currency: string | null;
      detectedAt: string;
      dismissed: boolean;
      entity: components['schemas']["AdsAlertEntityDto"];
      id: string;
      kind: "ad_rejected" | "delivery_issue" | "spend_no_results" | "connection_lost" | "sync_failing";
      message: string;
      platform: string;
      platformAdAccountId?: string;
      severity: "error" | "warning" | "info";
      title: string;
    };
    AdsAlertEntityDto: {
      id: string;
      level: "ad_account" | "campaign" | "ad_set" | "ad";
      name: string | null;
    };
    AdsAlertListDto: {
      alerts: components['schemas']["AdsAlertDto"][];
      counts: components['schemas']["AdsAlertCountsDto"];
    };
    AdsCapabilityDto: {
      objectives: string[];
    };
    AdsInstagramAccountDto: {
      igUserId: string;
      isPageBacked: boolean;
      profilePictureUrl?: string;
      source: "ad_account" | "promote_pages";
      username: string;
    };
    AdsInstagramAccountListDto: {
      accounts: components['schemas']["AdsInstagramAccountDto"][];
      pages: components['schemas']["AdsInstagramPageDto"][];
      resolved: components['schemas']["AdsInstagramResolvedDto"];
    };
    AdsInstagramPageDto: {
      connectedInstagramAccount?: components['schemas']["InstagramIdentityDto"];
      instagramBusinessAccount?: components['schemas']["InstagramIdentityDto"];
      name: string;
      pageId: string;
    };
    AdsInstagramPagingDto: {
      after: string | null;
    };
    AdsInstagramPostDto: {
      caption?: string;
      id: string;
      mediaType: string;
      mediaUrl?: string;
      permalink?: string;
      thumbnailUrl?: string;
      timestamp: string;
    };
    AdsInstagramPostListDto: {
      igUserId: string;
      paging: components['schemas']["AdsInstagramPagingDto"];
      posts: components['schemas']["AdsInstagramPostDto"][];
      username: string;
    };
    AdsInstagramResolvedDto: {
      igUserId: string | null;
      pageId: string | null;
      source: string | null;
    };
    AdsResponseDto: {
      ads: components['schemas']["AdDto"][];
      coverage: components['schemas']["AdCoverageDto"];
      pagination: components['schemas']["PaginationDto"];
    };
    AdsTimelineResponseDto: {
      backfillPending: boolean;
      rows: components['schemas']["AdsTimelineRowDto"][];
    };
    AdsTimelineRowDto: {
      actionValues: Record<string, number>;
      actions: Record<string, number>;
      clicks: number;
      conversions: number;
      costPerConversion: number;
      cpc: number;
      cpm: number;
      ctr: number;
      date: string;
      engagement: number;
      impressions: number;
      purchaseValue: number;
      reach: number;
      roas: number;
      spend: number;
    };
    AdvertiserDefinedEventDto: {
      mappedConversionType: string | null;
      name: string;
    };
    AdvertisingAccountDto: {
      id: string;
      name: string;
    };
    AdvertisingAccountsDto: {
      items: components['schemas']["AdvertisingAccountDto"][];
      nextCursor: string | null;
    };
    AdvertisingBudgetDto: {
      amount: string;
      currency: string | null;
      period: "daily" | "lifetime";
      unit: "major" | "minor" | "micros";
    };
    AdvertisingBudgetPatchDto: {
      amount: string;
      period: "daily" | "lifetime";
    };
    AdvertisingCapabilitiesDto: {
      canRead: boolean;
      canWrite: boolean;
      levels: components['schemas']["AdvertisingLevelCapabilityDto"][];
      platform: string;
    };
    AdvertisingEntityDto: {
      accountId: string;
      budgets: components['schemas']["AdvertisingBudgetDto"][];
      editableFields: Array<"name" | "status" | "daily_budget" | "lifetime_budget">;
      id: string;
      level: "campaign" | "ad_group" | "ad";
      name: string;
      parentId: string | null;
      revision: string;
      status: string;
    };
    AdvertisingEntityPageDto: {
      items: components['schemas']["AdvertisingEntityDto"][];
      nextCursor: string | null;
    };
    AdvertisingInsightsDto: {
      accountId: string;
      clicks: string | null;
      conversions: string | null;
      endDate: string;
      entityId: string;
      impressions: string | null;
      spend: components['schemas']["AdvertisingMoneyDto"] | null;
      startDate: string;
    };
    AdvertisingLevelCapabilityDto: {
      editableFields: Array<"name" | "status" | "daily_budget" | "lifetime_budget">;
      insights: boolean;
      level: "campaign" | "ad_group" | "ad";
      maxInsightDays: number;
      requiresParent: boolean;
    };
    AdvertisingMoneyDto: {
      amount: string;
      currency: string | null;
      unit: "major" | "minor" | "micros";
    };
    AdvertisingPatchDto: {
      budget?: components['schemas']["AdvertisingBudgetPatchDto"];
      name?: string;
      revision: string;
      status?: "active" | "paused";
    };
    AdvertisingUpdatedDto: {
      updated: true;
    };
    AgentSkillArgumentDto: {
      description: string;
      name: string;
      required: boolean;
    };
    AgentSkillDetailDto: {
      arguments: components['schemas']["AgentSkillArgumentDto"][];
      category: "publishing" | "inbox" | "analytics" | "accounts" | "crm" | "ads" | "commerce";
      description: string;
      name: string;
      promptTemplate: string;
      recommendedOperations: string[];
      slug: string;
      workflowSteps: string[];
    };
    AgentSkillSummaryDto: {
      arguments: components['schemas']["AgentSkillArgumentDto"][];
      category: "publishing" | "inbox" | "analytics" | "accounts" | "crm" | "ads" | "commerce";
      description: string;
      name: string;
      recommendedOperations: string[];
      slug: string;
    };
    AiAutomationSettingsDto: {
      enabled: boolean;
      maxMonthlyCallCap: number;
      monthlyCallCap: number;
      updatedAt: string | null;
      usage: components['schemas']["AiAutomationUsageDto"];
    };
    AiAutomationUsageDto: {
      calls: number;
      inputTokens: number;
      mode: "live";
      outputTokens: number;
      periodStart: string;
    };
    AiProviderCredentialDeleteResponseDto: {
      message: string;
    };
    AiProviderCredentialDto: {
      baseUrl: string | null;
      configured: boolean;
      createdAt: string | null;
      last4: string | null;
      provider: "anthropic" | "openai" | "google" | "mistral" | "groq" | "openrouter";
      updatedAt: string | null;
    };
    AiProviderCredentialListDto: {
      data: components['schemas']["AiProviderCredentialDto"][];
    };
    AllowedRedirectDto: {
      redirectUri: string;
    };
    AllowedRedirectListDto: {
      data: components['schemas']["AllowedRedirectDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    AnalyticsAddonAccessDto: {
      analytics: components['schemas']["AddonPriceDto"];
      appSumoTier: number | string | null;
      canAddToSubscription: boolean;
      hasAccess: boolean;
      inheritedFromRootUser: boolean;
      isAppSumoUser: boolean;
      plan: components['schemas']["AddonPlanDto"];
      reason?: "free_plan" | "appsumo_no_analytics" | "no_analytics";
      required: boolean;
      trialAvailable: boolean;
    };
    AnalyticsCapabilityDto: {
      account: string[];
      companion?: components['schemas']["AnalyticsCompanionCapabilityDto"];
      post: string[];
    };
    AnalyticsCompanionCapabilityDto: {
      granularity: "location";
    };
    AnalyticsDashboardResponseDto: {
      daily: components['schemas']["DashboardDayDto"][];
      dataAsOf: string | null;
      dateRange: components['schemas']["DashboardRangeDto"];
      followers: components['schemas']["DashboardFollowersDto"];
      previousFollowers?: components['schemas']["DashboardFollowersDto"];
      previousTotals?: components['schemas']["StoredMetricTotalsDto"];
      recentPosts: components['schemas']["DashboardPostDto"][];
      topPosts: components['schemas']["DashboardPostDto"][];
      totals: components['schemas']["StoredMetricTotalsDto"];
    };
    AnalyticsDeltaMetricsDto: {
      clicks: number;
      comments: number;
      impressions: number;
      likes: number;
      reach: number;
      saves: number;
      shares: number;
      views: number;
    };
    AnalyticsDeltaResponseDto: {
      data: components['schemas']["AnalyticsDeltaRowDto"][];
      hasMore: boolean;
      nextCursor: string;
    };
    AnalyticsDeltaRowDto: {
      accountId: string;
      isDeleted: boolean;
      metrics: components['schemas']["AnalyticsDeltaMetricsDto"];
      platform: string;
      platformPostId: string;
      postId: string;
      profileId: string;
      publishedAt: string;
      syncedAt: string;
    };
    AnalyticsMetricsDto: {
      clicks?: number;
      comments?: number;
      crosspostedViews?: number;
      facebookViews?: number;
      follows?: number;
      igReelsAvgWatchTime?: number;
      igReelsVideoViewTotalTime?: number;
      impressions?: number;
      likes?: number;
      quotes?: number;
      reach?: number;
      replies?: number;
      reposts?: number;
      retentionCurve?: components['schemas']["VideoRetentionPointDto"][];
      saves?: number;
      shares?: number;
      views?: number;
    };
    AnalyticsShareCardDto: {
      dataAsOf: string | null;
      engagementRate: number;
      exposure: components['schemas']["ShareCardExposureDto"];
      followers: components['schemas']["ShareCardFollowersDto"];
      interactions: components['schemas']["ShareCardInteractionsDto"];
      period: components['schemas']["ShareCardPeriodDto"];
      postsPublished: number;
      subject: components['schemas']["ShareCardAccountSubjectDto"] | components['schemas']["ShareCardWorkspaceSubjectDto"];
      topPost: components['schemas']["ShareCardTopPostDto"] | null;
    };
    ApiChangelogChangesDto: {
      endpoints: components['schemas']["ApiChangelogEndpointChangesDto"];
      schemas: components['schemas']["ApiChangelogSchemaChangesDto"];
    };
    ApiChangelogEndpointChangesDto: {
      added: components['schemas']["ApiChangelogOperationRefDto"][];
      modified: components['schemas']["ApiChangelogOperationRefDto"][];
      removed: components['schemas']["ApiChangelogOperationRefDto"][];
    };
    ApiChangelogEntryDto: {
      changes: components['schemas']["ApiChangelogChangesDto"];
      id: string;
      impact: "none" | "additive" | "action_required" | null;
      message: string;
      platforms: string[];
      publishedAt: string;
      specVersion: string | null;
      summary: string;
      title: string;
      type: "new_feature" | "breaking_change" | "improvement" | "deprecation" | "minor";
      url: string;
    };
    ApiChangelogOperationRefDto: {
      method: string;
      operationId?: string;
      path: string;
      tags?: string[];
    };
    ApiChangelogSchemaChangesDto: {
      added: string[];
      modified: string[];
      removed: string[];
    };
    ApiKeyDetailDto: {
      canCreateProfiles: boolean;
      createdAt: string;
      disabledResourceGroups: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks" | "commerce" | "creator_campaigns" | "money" | "calendar" | "files">;
      expiresAt: string | null;
      id: string;
      last4: string;
      lastUsedAt: string | null;
      name: string | null;
      permission: "read" | "read-write";
      prefix: string;
      profileIds: string[];
      readOnly: boolean;
      revokedAt: string | null;
      role: "read" | "read-write";
      scope: "full" | "profiles";
    };
    ApiKeyDto: {
      canCreateProfiles: boolean;
      createdAt: string;
      disabledResourceGroups: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks" | "commerce" | "creator_campaigns" | "money" | "calendar" | "files">;
      expiresAt: string | null;
      id: string;
      last4: string;
      lastUsedAt: string | null;
      name: string | null;
      prefix: string;
      profileIds: string[];
      readOnly: boolean;
      scope: "full" | "profiles";
    };
    ApiKeyListDto: {
      apiKeys: components['schemas']["ZernioApiKeyProjectionDto"][];
      data: components['schemas']["ApiKeyDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    AppLovinAdsCredentialsRequestDto: {
      accountId?: string;
      apiKey?: string;
      campaignApiKey?: string;
      eventKey?: string;
      name?: string;
      profileId: string;
      reconnectAccountId?: string;
      redirect_url?: string;
      reportKey?: string;
      state?: string;
    };
    AppLovinAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      axonAccountId?: string;
      eventKey?: string;
      redirectUrl?: string;
    };
    AppleAdsAdGroupCreateRequestDto: {
      cpaGoal?: components['schemas']["AppleAdsKeywordBidDto"];
      customerType?: "ALL" | "NEW" | "RETURNING" | "RE_DOWNLOAD";
      defaultBidAmount: components['schemas']["AppleAdsKeywordBidDto"];
      devices?: Array<"IPHONE" | "IPAD">;
      endTime?: string;
      name: string;
      pricingModel?: "CPC" | "CPM";
      searchMatch?: boolean;
      startTime: string;
      status?: "ENABLED" | "PAUSED";
    };
    AppleAdsAdGroupDto: {
      campaignId: string;
      cpaGoal: components['schemas']["AppleAdsKeywordBidDto"] | null;
      customerType: "ALL" | "NEW" | "RETURNING" | "RE_DOWNLOAD" | null;
      defaultBidAmount: components['schemas']["AppleAdsKeywordBidDto"] | null;
      devices: Array<"IPHONE" | "IPAD">;
      endTime: string | null;
      id: string;
      name: string;
      orgId: string;
      searchMatch: boolean;
      startTime: string | null;
      status: string;
    };
    AppleAdsAdGroupUpdateRequestDto: {
      cpaGoal?: components['schemas']["AppleAdsKeywordBidDto"];
      customerType?: "ALL" | "NEW" | "RETURNING" | "RE_DOWNLOAD";
      defaultBidAmount?: components['schemas']["AppleAdsKeywordBidDto"];
      devices?: Array<"IPHONE" | "IPAD">;
      endTime?: string;
      name?: string;
      searchMatch?: boolean;
      startTime?: string;
      status?: "ENABLED" | "PAUSED";
    };
    AppleAdsCampaignCreateRequestDto: {
      adChannelType?: "SEARCH" | "DISPLAY";
      adamId: string;
      billingEvent?: "TAPS" | "IMPRESSIONS";
      budgetAmount?: components['schemas']["AppleAdsKeywordBidDto"];
      countriesOrRegions: string[];
      dailyBudgetAmount?: components['schemas']["AppleAdsKeywordBidDto"];
      invoiceDetails?: components['schemas']["AppleAdsInvoiceDetailsDto"];
      name: string;
      sapinLawResponse?: "YES" | "NO" | "NOT_APPLICABLE";
      status?: "ENABLED" | "PAUSED";
      supplySources?: string[];
    };
    AppleAdsCampaignDto: {
      adamId: string | null;
      budgetAmount: components['schemas']["AppleAdsKeywordBidDto"] | null;
      countriesOrRegions: string[];
      dailyBudgetAmount: components['schemas']["AppleAdsKeywordBidDto"] | null;
      id: string;
      invoiceDetails: components['schemas']["AppleAdsInvoiceDetailsDto"] | null;
      name: string;
      orgId: string;
      sapinLawResponse: "YES" | "NO" | "NOT_APPLICABLE" | null;
      status: string;
    };
    AppleAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      orgId: string;
      redirectUrl?: string;
    };
    AppleAdsDateRangeDto: {
      endDate: string;
      startDate: string;
    };
    AppleAdsGeoLocationDto: {
      countryCode: string | null;
      displayName: string;
      entity: "Country" | "AdminArea" | "Locality";
      id: string;
    };
    AppleAdsGeoSearchResponseDto: {
      items: components['schemas']["AppleAdsGeoLocationDto"][];
      pagination: components['schemas']["AppleAdsPaginationDto"];
    };
    AppleAdsImpressionShareResponseDto: {
      dateRange: components['schemas']["AppleAdsDateRangeDto"];
      items: components['schemas']["AppleAdsImpressionShareRowDto"][];
      pagination: components['schemas']["AppleAdsPaginationDto"];
    };
    AppleAdsImpressionShareRowDto: {
      countryOrRegion: string | null;
      date: string | null;
      highImpressionShare: number | null;
      impressionShare: string | null;
      lowImpressionShare: number | null;
      rank: string | null;
      searchTerm: string;
    };
    AppleAdsInvoiceDetailsDto: {
      billingContactEmail?: string;
      buyerEmail?: string;
      buyerName?: string;
      clientName?: string;
      orderNumber?: string;
    };
    AppleAdsKeywordBidDto: {
      amount: string;
      currency: string;
    };
    AppleAdsKeywordCreateItemDto: {
      bidAmount?: components['schemas']["AppleAdsKeywordBidDto"];
      matchType: "EXACT" | "BROAD";
      status?: "ACTIVE" | "PAUSED";
      text: string;
    };
    AppleAdsKeywordDto: {
      adGroupId: string;
      bidAmount: components['schemas']["AppleAdsKeywordBidDto"] | null;
      campaignId: string;
      deleted: boolean;
      id: string;
      matchType: "EXACT" | "BROAD";
      status: string;
      text: string;
    };
    AppleAdsKeywordListResponseDto: {
      hasMore: boolean;
      items: components['schemas']["AppleAdsKeywordDto"][];
      total: number;
    };
    AppleAdsKeywordUpdateItemDto: {
      bidAmount?: components['schemas']["AppleAdsKeywordBidDto"];
      id: string;
      status?: "ACTIVE" | "PAUSED";
    };
    AppleAdsKeywordsCreateRequestDto: {
      keywords: components['schemas']["AppleAdsKeywordCreateItemDto"][];
    };
    AppleAdsKeywordsUpdateRequestDto: {
      keywords: components['schemas']["AppleAdsKeywordUpdateItemDto"][];
    };
    AppleAdsKeywordsWriteResponseDto: {
      items: components['schemas']["AppleAdsKeywordDto"][];
    };
    AppleAdsLowVolumeSearchTermDto: {
      adGroupId: string | null;
      clicks: number | null;
      conversions: number | null;
      currency: string | null;
      impressions: number | null;
      keywordId: string | null;
      lowVolume: boolean;
      lowVolumeReason: "LOW_VOLUME_FLAG" | "OTHER_BUCKET" | "MISSING_TEXT" | "AUTO_SOURCE";
      matchType: string | null;
      searchTermSource: string | null;
      searchTermText: string | null;
      spend: number | null;
    };
    AppleAdsLowVolumeSearchTermsResponseDto: {
      items: components['schemas']["AppleAdsLowVolumeSearchTermDto"][];
      pagination: components['schemas']["AppleAdsPaginationDto"];
    };
    AppleAdsNegativeKeywordCreateItemDto: {
      matchType: "EXACT" | "BROAD";
      status?: "ACTIVE" | "PAUSED";
      text: string;
    };
    AppleAdsNegativeKeywordDto: {
      adGroupId: string | null;
      campaignId: string;
      deleted: boolean;
      id: string;
      matchType: "EXACT" | "BROAD";
      status: string;
      text: string;
    };
    AppleAdsNegativeKeywordListResponseDto: {
      hasMore: boolean;
      items: components['schemas']["AppleAdsNegativeKeywordDto"][];
      total: number;
    };
    AppleAdsNegativeKeywordsCreateRequestDto: {
      keywords: components['schemas']["AppleAdsNegativeKeywordCreateItemDto"][];
    };
    AppleAdsNegativeKeywordsWriteResponseDto: {
      items: components['schemas']["AppleAdsNegativeKeywordDto"][];
    };
    AppleAdsPaginationDto: {
      hasMore: boolean;
      limit: number;
      offset: number;
      total: number;
    };
    AppleAdsSearchTermDto: {
      adGroupId: string | null;
      clicks: number | null;
      conversions: number | null;
      currency: string | null;
      impressions: number | null;
      keywordId: string | null;
      matchType: string | null;
      searchTermSource: string | null;
      searchTermText: string;
      spend: number | null;
    };
    AppleAdsSearchTermPopularityItemDto: {
      countryOrRegion: string;
      popularityScore: number | null;
      term: string;
    };
    AppleAdsSearchTermPopularityResponseDto: {
      items: components['schemas']["AppleAdsSearchTermPopularityItemDto"][];
      pagination: components['schemas']["AppleAdsPaginationDto"];
    };
    AppleAdsSearchTermsResponseDto: {
      hasMore: boolean;
      items: components['schemas']["AppleAdsSearchTermDto"][];
      total: number;
    };
    ApproveCliDeviceAuthResultDto: {
      keyPrefix: string;
      status: "authorized";
    };
    ApprovePostDto: {
      note?: string | null;
    };
    ApproveTeamJoinRequestDto: {
      profileIds?: string[] | null;
      role?: "admin" | "member" | "read_only" | "billing_admin";
    };
    ArchiveAdLeadFormResponseDto: {
      archived: boolean;
      formId: string;
    };
    AskSupportQuestionDto: {
      context?: components['schemas']["SupportRunContextDto"];
      maxCostUsd?: number;
      message: string;
      threadId?: string;
    };
    AssignAdAccountUserRequestDto: {
      accountId: string;
      adAccountId: string;
      tasks: Array<"MANAGE" | "ADVERTISE" | "ANALYZE" | "DRAFT">;
      userId: string;
    };
    AssignGmbLocationDto: {
      googleAccountId?: string;
      profileId: string;
      selectedLocationId: string;
    };
    AssignGmbLocationResponseDto: {
      account: components['schemas']["GoogleBusinessConnectedAccountCompatibilityDto"];
      message: string;
    };
    AssignPageUserDto: {
      accountId: string;
      businessId: string;
      pageId: string;
      tasks: Array<"MANAGE" | "CREATE_CONTENT" | "MODERATE" | "MESSAGING" | "ADVERTISE" | "ANALYZE">;
      userId: string;
    };
    AssignTrackingTagUserDto: {
      tasks: Array<"AA_ANALYZE" | "ADVERTISE" | "ANALYZE" | "EDIT" | "UPLOAD">;
      userId: string;
    };
    AssignTrackingTagUserResponseDto: {
      platform: string;
      tasks: string[];
      userId: string;
    };
    AsyncJobDto: {
      createdAt: string;
      error: Record<string, unknown> | null;
      expiresAt: string | null;
      finishedAt: string | null;
      id: string;
      kind: string;
      progress: number;
      resourceId: string | null;
      resourceType: string | null;
      result: Record<string, unknown> | null;
      startedAt: string | null;
      status: "queued" | "running" | "succeeded" | "failed";
      updatedAt: string;
    };
    AsyncJobListDto: {
      data: components['schemas']["AsyncJobDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    AsyncJobResultDto: {
      jobId: string;
      result: Record<string, unknown> | null;
      status: "succeeded";
    };
    AttachNumberToSipTrunkDto: {
      sipTrunkId: string;
    };
    AttentiveCredentialsRequestDto: {
      apiKey: string;
      name?: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    AttentiveCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      companyId: string;
      redirectUrl?: string;
    };
    AudienceSegmentDto: {
      dimension: string;
      value: number;
    };
    AuditLogEntryDto: {
      action: "account.connected" | "account.disconnected" | "api_key.created" | "api_key.revoked" | "webhook_endpoint.created" | "webhook_endpoint.updated" | "webhook_endpoint.deleted" | "team_member.role_changed" | "team_member.removed" | "team_invitation.created" | "team_invitation.revoked" | "team_invitation.accepted" | "user.password_changed" | "connect_allowed_redirect.added" | "connect_allowed_redirect.removed" | "team.deactivation_requested" | "team.deactivated" | "ai_provider_credential.saved" | "ai_provider_credential.deleted" | "ai_automation_settings.updated" | "sso_connection.saved" | "sso_connection.deleted" | "sso_connection.verified" | "sso_login.succeeded" | "user.two_factor_enabled" | "user.two_factor_disabled" | "user.recovery_codes_regenerated" | "user.recovery_code_used" | "user_session.revoked" | "user_session.others_revoked" | "commerce_order.refunded" | "commerce_order.cancelled" | "commerce_order.edited" | "commerce_order.address_changed" | "creator_submission.ad_launched" | "creator_submission.spark_code_changed" | "content_retention.updated";
      actorId: string | null;
      actorType: "user" | "api_key" | "creator";
      after: Record<string, unknown> | null;
      before: Record<string, unknown> | null;
      createdAt: string;
      id: string;
      ip: string | null;
      mode: "live" | "test" | null;
      resourceId: string | null;
      resourceType: string | null;
      userAgent: string | null;
    };
    AuditLogListDto: {
      data: components['schemas']["AuditLogEntryDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    AuthTeamDto: {
      id: string;
      name: string;
    };
    AuthUserDto: {
      email: string;
      id: string;
      name: string | null;
    };
    AuthenticityReasonDto: {
      code: "late_block" | "flat_engagement" | "view_follower_gap" | "cap_seeking" | "prior_flags" | "no_watch_signal" | "engagement_exceeds_impressions" | "abnormally_high_engagement_rate" | "low_discussion_to_like_ratio" | "comment_spike_vs_likes";
      weight: number;
    };
    AutoRechargeConfigDto: {
      amountMicros: number;
      amountUsd: string;
      enabled: boolean;
      thresholdMicros: number;
      thresholdUsd: string;
    };
    AutoRechargeSettingsDto: {
      amountMicros: number;
      amountUsd: string;
      enabled: boolean;
      thresholdMicros: number;
      thresholdUsd: string;
      updatedAt: string;
    };
    AutoUpgradeResponseDto: {
      autoUpgrade: boolean;
    };
    AutomationActionListDto: {
      actions: Record<string, unknown>[];
      nextCursor: string | null;
    };
    AutomationAdAccountControlsDto: {
      accountId: string | null;
      adAccountId: string;
      dailyRaiseLimit: number | null;
      paused: boolean;
      pausedAt: string | null;
      platform: string;
    };
    AutomationApprovalDto: {
      automationId: string;
      canDecide: boolean;
      changes: Record<string, unknown>[];
      checkId: string;
      createdAt: string;
      decidedAt: string | null;
      decidedBy: Record<string, unknown> | null;
      expiresAt: string;
      id: string;
      status: "pending" | "approved" | "rejected" | "expired" | "cancelled";
      to: string[];
    };
    AutomationApprovalListDto: {
      approvals: components['schemas']["AutomationApprovalDto"][];
    };
    AutomationApprovalResponseDto: {
      approval: components['schemas']["AutomationApprovalDto"];
    };
    AutomationBacktestDto: {
      currency: string | null;
      days: Record<string, unknown>[];
      from: string;
      notes: Record<string, unknown>[];
      timezone: string;
      timezoneAssumed: boolean;
      to: string;
      totals: Record<string, unknown>;
    };
    AutomationCatalogDto: {
      alert: Record<string, unknown>;
      approval: Record<string, unknown>;
      conditions: Record<string, unknown>;
      filters: Record<string, unknown>;
      groups: Record<string, unknown>;
      limits: string[];
      schema: Record<string, unknown>;
      subjects: Record<string, unknown>[];
      triggers: Record<string, unknown>[];
    };
    AutomationCheckListDto: {
      checks: Record<string, unknown>[];
      nextCursor: string | null;
    };
    AutomationControlsDto: {
      adAccounts: components['schemas']["AutomationAdAccountControlsDto"][];
      paused: boolean;
      pausedAt: string | null;
    };
    AutomationControlsResponseDto: {
      controls: components['schemas']["AutomationControlsDto"];
    };
    AutomationDto: {
      alert?: Record<string, unknown>;
      conditions: Record<string, unknown>;
      createdAt: string;
      id: string;
      kind: "ad_rule";
      lastCheckAt: string | null;
      limits: Record<string, unknown>;
      name: string;
      nextCheckAt: string | null;
      status: "active" | "paused";
      steps: Record<string, unknown>[];
      subjects: Record<string, unknown>;
      template?: Record<string, unknown>;
      timezone: string | null;
      timezoneSource: "ad_account" | "default_utc" | null;
      trigger: Record<string, unknown>;
      updatedAt: string;
      version: string;
    };
    AutomationListDto: {
      automations: components['schemas']["AutomationDto"][];
      nextCursor: string | null;
    };
    AutomationPreviewDto: {
      currency: string | null;
      evaluated: number;
      evaluatedAt: string;
      hourlyThrough: string | null;
      matched: number;
      subjects: Record<string, unknown>[];
      timezone: string;
      timezoneAssumed: boolean;
      today: string;
      truncated: boolean;
    };
    AutomationRequestDto: {
      alert?: Record<string, unknown> | null;
      conditions: Record<string, unknown>;
      limits?: Record<string, unknown>;
      name: string;
      status?: "paused";
      steps: Record<string, unknown>[];
      subjects: Record<string, unknown>;
      trigger: Record<string, unknown>;
    };
    AutomationResponseDto: {
      automation: components['schemas']["AutomationDto"];
    };
    AutomationRunListDto: {
      nextCursor: string | null;
      runs: Record<string, unknown>[];
    };
    AutomationRunResponseDto: {
      run: Record<string, unknown>;
    };
    AutomationTemplateDeletedDto: {
      deleted: boolean;
    };
    AutomationTemplateDto: {
      areas: string[];
      automations: Record<string, unknown>[];
      createdAt?: string;
      createdBy?: string;
      description: string;
      id: string;
      inputs: Record<string, unknown>[];
      installedInTeam?: number;
      installs: number;
      name: string;
      publisher: Record<string, unknown>;
      share: Record<string, unknown> | null;
      updatedAt?: string;
      version: number;
      visibility: "team" | "link" | "public";
    };
    AutomationTemplateInstallResponseDto: {
      installation?: Record<string, unknown>;
      installations?: Record<string, unknown>[];
    };
    AutomationTemplateListDto: {
      templates: components['schemas']["AutomationTemplateDto"][];
    };
    AutomationTemplateRequestDto: {
      automations?: Record<string, unknown>[];
      description?: string;
      from?: Record<string, unknown>;
      name?: string;
      visibility?: "team" | "link";
    };
    AutomationTemplateResponseDto: {
      template: components['schemas']["AutomationTemplateDto"];
    };
    AutomationTestRequestDto: {
      subjectId?: string;
    };
    AutomationTestResponseDto: {
      decision: Record<string, unknown>;
    };
    AutomationTestSampleDto: {
      kind: "ad_rule";
      sample: Record<string, unknown>;
    };
    AvailableWhatsAppNumberDto: {
      phoneNumber: string;
    };
    AvailableWhatsAppNumbersResponseDto: {
      country: string;
      numberType: string;
      numbers: components['schemas']["AvailableWhatsAppNumberDto"][];
    };
    AwinCredentialsRequestDto: {
      advertiserId: string;
      apiKey: string;
      name?: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    AwinCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      advertiserId: string;
      redirectUrl?: string;
    };
    BalanceHostedTopUpSessionDto: {
      amountMicros: number;
      amountUsd: string;
      currency: string;
      id: string;
      url: string;
    };
    BalanceSummaryDto: {
      autoRecharge: components['schemas']["AutoRechargeConfigDto"];
      balanceMicros: number;
      balanceUsd: string;
      currency: string;
      updatedAt: string;
    };
    BalanceTopUpPreviewDto: {
      amountMicros: number;
      amountUsd: string;
      currency: string;
      currentBalanceMicros: number;
      processingFeeMicros: number;
      projectedBalanceMicros: number;
      totalChargeMicros: number;
    };
    BalanceTransactionDto: {
      amountMicros: number;
      amountUsd: string;
      balanceAfterMicros: number;
      balanceAfterUsd: string;
      createdAt: string;
      currency: string;
      description: string;
      id: string;
      idempotencyKey: string | null;
      kind: "topup" | "auto_recharge" | "usage_debit" | "refund" | "adjustment";
      referenceId: string | null;
      referenceType: string | null;
      stripeSessionId: string | null;
    };
    BalanceTransactionListDto: {
      items: components['schemas']["BalanceTransactionDto"][];
      nextCursor: string | null;
    };
    BestTimeResponseDto: {
      slots: components['schemas']["BestTimeSlotDto"][];
    };
    BestTimeSlotDto: {
      avg_engagement: number;
      day_of_week: number;
      hour: number;
      post_count: number;
    };
    BillingCheckoutSessionDto: {
      amountMicros: number;
      amountUsd: string;
      currency: string;
      id: string;
      url: string;
    };
    BillingDetailsDto: {
      addressLine1: string | null;
      addressLine2: string | null;
      autoUpgrade: boolean;
      billingEmail: string | null;
      city: string | null;
      companyName: string | null;
      country: string | null;
      postalCode: string | null;
      state: string | null;
      taxId: string | null;
      taxIdType: string | null;
      updatedAt: string | null;
    };
    BillingDto: {
      balanceMicros: number;
      balanceUsd: string;
      currency: "USD";
      insufficientBalance: components['schemas']["BillingInsufficientBalanceDto"];
      microsPerUnit: number;
      paymentLapse: components['schemas']["BillingPaymentLapseDto"] | null;
      unsettledFunds: components['schemas']["BillingUnsettledFundsDto"];
      updatedAt: string | null;
    };
    BillingInsufficientBalanceDto: {
      blocksPublishOn: Array<"instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon">;
      enforcement: "not_enforced" | "enforced";
      errorCode: string;
      neverBlocksPublishOn: Array<"instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon">;
    };
    BillingInvoiceDto: {
      amountDue: number;
      amountPaid: number;
      createdAt: string;
      currency: string;
      hostedInvoiceUrl: string | null;
      id: string;
      invoicePdfUrl: string | null;
      number: string | null;
      paidAt: string | null;
      periodEnd: string | null;
      periodStart: string | null;
      status: string | null;
      total: number;
    };
    BillingInvoiceListDto: {
      data: components['schemas']["BillingInvoiceDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    BillingInvoiceReceiptDto: {
      amountPaid: number;
      currency: string;
      hostedInvoiceUrl: string | null;
      invoiceId: string;
      invoicePdfUrl: string | null;
      paidAt: string | null;
      receiptUrl: string | null;
      status: string | null;
    };
    BillingPaymentLapseDto: {
      connectedAccounts: number;
      freeAccounts: number;
      graceEndsAt: string;
      lapsedAt: string;
      state: "grace" | "paused";
    };
    BillingRedirectDto: {
      url: string;
    };
    BillingUnsettledFundsDto: {
      errorCode: string;
      settlementWindowDays: number;
      spendAllowanceMicros: number;
      spendAllowanceUsd: string;
    };
    Bitrix24CredentialsRequestDto: {
      profileId: string;
      webhookUrl: string;
    };
    BlogArticleTargetInputDto: {
      accountId: string;
      blogId: string;
    };
    BlogArticleTargetResultDto: {
      accountId: string;
      articleId?: string;
      blogId: string;
      error?: string;
      status: "created" | "failed";
    };
    BlogConnectUrlResponseDto: {
      authUrl: string;
      state: string;
    };
    BlogConnectedAccountDto: {
      _id: string;
      displayName: string;
      platform: "wordpress" | "webflow";
      profileId: string;
      username: string;
    };
    BlogDraftDto: {
      accountId: string | null;
      blogId: string;
      content: string | null;
      createdAt: string;
      id: string;
      platform: "shopify" | "wordpress" | "wix" | "webflow" | null;
      profileId: string;
      status: "draft";
      summary: string | null;
      tags: string[];
      title: string | null;
      updatedAt: string;
    };
    BlogDraftListResponseDto: {
      data: components['schemas']["BlogDraftDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    BlogTokenConnectResponseDto: {
      account: components['schemas']["BlogConnectedAccountDto"];
    };
    BlueskyConnectedAccountDto: {
      _id: string;
      displayName?: string;
      enabled?: boolean;
      followersCount?: number;
      followersLastUpdated?: string;
      isActive: boolean;
      metadata?: Record<string, unknown>;
      needsReconnection?: boolean;
      parentAccountId?: string | null;
      platform: "bluesky";
      profileId: string | {
        _id?: string;
        color?: string;
        createdAt?: string;
        description?: string;
        isDefault?: boolean;
        isOverLimit?: boolean;
        name?: string;
        userId?: string;
      };
      profilePicture?: string | null;
      profileUrl?: string;
      username?: string;
    };
    BlueskyCredentialsRequestDto: {
      appPassword: string;
      identifier: string;
      redirectUri?: string;
      state: string;
    };
    BlueskyCredentialsResponseDto: {
      account: components['schemas']["BlueskyConnectedAccountDto"];
      message: string;
    };
    BlueskySettingsResponseDto: {
      defaultLangs: string[] | null;
    };
    BoostPostDto: {
      accountId: string;
      adAccountId: string;
      adSet?: components['schemas']["AdChainAdSetDto"];
      adSetId?: string;
      ads: components['schemas']["AdChainBoostAdDto"][];
      campaign?: components['schemas']["AdChainCampaignDto"];
      status?: "ACTIVE" | "PAUSED";
    };
    BroadcastDeleteResponseDto: {
      message: string;
      success: true;
    };
    BroadcastDto: {
      accountId: string;
      cancelledAt: string | null;
      createdAt: string;
      description: string | null;
      finishedAt: string | null;
      id: string;
      message: string | null;
      name: string;
      platform: string;
      profileId: string;
      scheduledAt: string | null;
      segmentFilters: Record<string, unknown> | null;
      startedAt: string | null;
      status: "draft" | "scheduled" | "sending" | "completed" | "failed" | "cancelled";
      template: Record<string, unknown> | null;
      updatedAt: string;
    };
    BroadcastListResponseDto: {
      broadcasts: components['schemas']["BroadcastDto"][];
      pagination: components['schemas']["BroadcastPaginationDto"];
      success: true;
    };
    BroadcastPaginationDto: {
      hasMore: boolean;
      limit: number;
      skip: number;
      total: number;
    };
    BroadcastRecipientDto: {
      address: string;
      attempts: number;
      broadcastId: string;
      channelId: string | null;
      contactId: string | null;
      createdAt: string;
      deliveredAt: string | null;
      errorCode: string | null;
      errorMessage: string | null;
      failedAt: string | null;
      id: string;
      readAt: string | null;
      sentAt: string | null;
      status: "pending" | "sent" | "delivered" | "read" | "failed";
      updatedAt: string;
    };
    BroadcastRecipientErrorDto: {
      code: string;
      contactId: string | null;
      message: string;
      phone: string | null;
    };
    BroadcastRecipientListResponseDto: {
      pagination: components['schemas']["BroadcastPaginationDto"];
      recipients: components['schemas']["BroadcastRecipientDto"][];
      success: true;
    };
    BroadcastResponseDto: {
      broadcast: components['schemas']["BroadcastDto"];
      success: true;
    };
    BulkAdCampaignItemDto: {
      platform: string;
      platformCampaignId: string;
    };
    BulkAdCampaignResultDto: {
      error?: string;
      platform: string;
      platformCampaignId: string;
      skipped: number;
      updated: number;
    };
    BulkAdCampaignTotalsDto: {
      failed: number;
      skipped: number;
      updated: number;
    };
    BulkContactDto: {
      accountId?: string;
      avatarUrl?: string;
      company?: string;
      displayIdentifier?: string;
      displayName?: string;
      email?: string;
      externalId?: string;
      firstSeenAt?: string;
      isBlocked?: boolean;
      isSubscribed?: boolean;
      locale?: string;
      notes?: string;
      platform?: string;
      tags?: string[];
      timezone?: string;
    };
    BulkCreateContactsDto: {
      contacts: components['schemas']["BulkContactDto"][];
      profileId: string;
    };
    BulkCreateContactsResponseDto: {
      created: components['schemas']["ContactDto"][];
      errors: components['schemas']["BulkErrorDto"][];
      skipped: components['schemas']["BulkSkippedDto"][];
    };
    BulkDeletePostsDto: {
      filters?: components['schemas']["BulkDeletePostsFiltersDto"] | null;
      postIds?: string[] | null;
    };
    BulkDeletePostsFiltersDto: {
      dateFrom?: string;
      dateTo?: string;
      platform?: string;
      profileId?: string;
      status?: string;
    };
    BulkDeletePostsResponseDto: {
      deletedCount: number;
      hiddenCount: number;
      message: string;
      skippedPublished: number;
    };
    BulkErrorDto: {
      code: string;
      index: number;
      message: string;
      param?: string;
    };
    BulkPostErrorDto: {
      code: string;
      message: string;
      param?: string;
      type: string;
    };
    BulkPostResultDto: {
      error?: components['schemas']["BulkPostErrorDto"];
      post?: components['schemas']["CreatedPostDto"];
      row: number;
      status: number;
      targets?: components['schemas']["CreatedPostTargetDto"][];
    };
    BulkPostsResponseDto: {
      dryRun: boolean;
      failed: number;
      results: components['schemas']["BulkPostResultDto"][];
      succeeded: number;
      total: number;
    };
    BulkSkippedDto: {
      contactId: string;
      index: number;
    };
    BulkUpdateAdCampaignStatusDto: {
      campaigns: components['schemas']["BulkAdCampaignItemDto"][];
      status: "active" | "paused";
    };
    BulkUpdateAdCampaignStatusResponseDto: {
      results: components['schemas']["BulkAdCampaignResultDto"][];
      status: "active" | "paused";
      totals: components['schemas']["BulkAdCampaignTotalsDto"];
    };
    BulkUploadPostResultDto: {
      createdPostId?: string;
      errors?: string[];
      ok: boolean;
      rowIndex: number;
    };
    BulkUploadPostsResponseDto: {
      invalid: number;
      rateLimitedAccounts?: components['schemas']["BulkUploadRateLimitedAccountDto"][];
      results: components['schemas']["BulkUploadPostResultDto"][];
      total: number;
      valid: number;
      warnings: string[];
    };
    BulkUploadRateLimitedAccountDto: {
      accountId: string;
      platform: string;
      rateLimitedUntil: string;
      username: string;
    };
    BusinessAgentAllowlistEntry: {
      consumer_bsuid?: string;
      consumer_phone_number?: string;
      id: string;
    };
    BusinessAgentBudgets: {
      budgets: Array<{
        budget_id: string;
        end_date?: string;
        max_budget: number;
        start_date?: string;
        time_window: "one_day" | "seven_days" | "fourteen_days" | "thirty_days";
        unit_type: "token" | "ai_turn";
      }>;
    };
    BusinessAgentBudgetsInput: {
      budgets: Array<{
        budget_id?: string;
        end_date?: string;
        max_budget: number;
        start_date?: string;
        time_window: "one_day" | "seven_days" | "fourteen_days" | "thirty_days";
        unit_type: "token" | "ai_turn";
      }>;
      confirm_unlimited?: boolean;
    };
    BusinessAgentBusinessInformation: {
      business_description?: string;
      contact_info?: {
        address?: string;
        email?: string;
        hours_of_operation?: string;
      } | null;
      delivery_and_shipping?: string;
      payment_method?: string;
      purchase_info?: string;
      return_policy?: string;
    };
    BusinessAgentBusinessInformationInput: {
      business_description?: string;
      contact_info?: {
        address?: string;
        email?: string;
        hours_of_operation?: string;
      } | null;
      delivery_and_shipping?: string;
      payment_method?: string;
      purchase_info?: string;
      return_policy?: string;
    };
    BusinessAgentConnector: {
      auth_config?: {
        api_key?: {
          body_params?: {
            field_name: string;
            prefix?: string;
          }[];
          headers?: {
            field_name: string;
            prefix?: string;
          }[];
          query_params?: {
            field_name: string;
            prefix?: string;
          }[];
        };
        oauth2_client_credentials?: {
          client_id: string;
          scopes_to_request?: string[];
          token_request_content_type?: string;
          token_url: string;
        };
      };
      auth_type: string;
      base_url: string;
      connection_status?: {
        error_message?: string;
        status: string;
      };
      connector_protocol?: string;
      description?: string;
      id: string;
      mcp_tool_sync?: {
        fingerprint?: string;
        last_attempted_at?: number;
        last_successful_at?: number;
        status: string;
        tool_count?: number;
      };
      mtls_config?: {
        ca_certificate?: string;
        client_certificate?: string;
        expires_at?: number;
        fingerprint?: string;
        has_certificate: boolean;
        subject?: string;
      };
      name: string;
      requires_certificate?: boolean;
      user_auth_injection_config?: {
        field_name: string;
        location: string;
        prefix?: string;
      };
    };
    BusinessAgentConnectorInput: {
      auth_config?: {
        api_key?: {
          body_params?: {
            field_name: string;
            prefix?: string;
            value: string;
          }[];
          headers?: {
            field_name: string;
            prefix?: string;
            value: string;
          }[];
          query_params?: {
            field_name: string;
            prefix?: string;
            value: string;
          }[];
        };
        oauth2_client_credentials?: {
          client_id: string;
          client_secret: string;
          scopes_to_request?: string[];
          token_request_content_type?: "application/x-www-form-urlencoded" | "application/json";
          token_url: string;
        };
      };
      auth_type: "OAUTH2_CLIENT_CREDENTIALS" | "API_KEY" | "NONE";
      base_url: string;
      connector_protocol?: "HTTP" | "MCP";
      description: string;
      name: string;
      requires_certificate?: boolean;
      user_auth_injection_config?: {
        field_name: string;
        location: "body" | "headers" | "path" | "query";
        prefix?: string;
      };
    };
    BusinessAgentConnectorLogs: {
      data: {
        error_message?: string;
        event_time?: string;
        failure_code_name?: string;
        last_seen?: string;
        occurrences?: number;
        tool_name?: string;
      }[];
      stats?: {
        avg_latency_s?: number;
        exception_count?: number;
        p95_latency_s?: number;
        p99_latency_s?: number;
        start_count?: number;
        success_count?: number;
        success_rate?: number;
        time_window_seconds?: number;
      };
    };
    BusinessAgentConnectorTool: {
      description: string;
      id: string;
      name: string;
      request_definition: {
        body?: Record<string, unknown> | null;
        headers?: Record<string, unknown> | null;
        method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
        path: string;
        path_parameters?: Record<string, unknown> | null;
        query_parameters?: Record<string, unknown> | null;
      };
      transformation_spec?: Record<string, unknown> | null;
      user_auth_action_config?: Record<string, unknown>;
      user_auth_required?: boolean;
    };
    BusinessAgentConnectorToolInput: {
      description: string;
      name: string;
      request_definition: {
        body?: Record<string, unknown> | null;
        headers?: Record<string, unknown> | null;
        method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
        path: string;
        path_parameters?: Record<string, unknown> | null;
        query_parameters?: Record<string, unknown> | null;
      };
      transformation_spec?: Record<string, unknown> | null;
      user_auth_action_config?: Record<string, unknown>;
      user_auth_required?: boolean;
    };
    BusinessAgentEventStatus: {
      conversation_id?: string;
      created_at: string;
      error_message?: string;
      event_type: string;
      skipped_reason?: string;
      status: string;
      updated_at: string;
    };
    BusinessAgentFaq: {
      answer: string;
      created_at?: number;
      id: string;
      metadata?: Record<string, string>;
      question: string;
    };
    BusinessAgentFaqInput: {
      answer: string;
      metadata?: Record<string, string>;
      question: string;
    };
    BusinessAgentKnowledgeFile: {
      file_name: string;
      id: string;
    };
    BusinessAgentSettings: {
      agent_id: string;
      ai_audience?: "EVERYONE" | "ALLOWLISTED_ONLY" | null;
      channel: string;
      followup?: {
        enabled: boolean;
        followup_interval_in_seconds?: 0 | 300 | 900 | 1800 | 3600 | 7200 | 28800 | 86400;
        message?: string;
      } | null;
      handoff?: {
        enabled: boolean;
        message?: string;
        message_selection?: "DEFAULT" | "AGENT" | "CUSTOM";
      } | null;
      never_say_phrases?: string[];
      rollout: {
        enabled: boolean;
      };
    };
    BusinessAgentSettingsInput: {
      ai_audience?: "EVERYONE" | "ALLOWLISTED_ONLY";
      followup?: {
        enabled: boolean;
        followup_interval_in_seconds?: 0 | 300 | 900 | 1800 | 3600 | 7200 | 28800 | 86400;
        message?: string;
      };
      handoff?: {
        enabled: boolean;
        message?: string;
        message_selection?: "DEFAULT" | "AGENT" | "CUSTOM";
      };
      never_say_phrases?: string[];
      rollout?: {
        enabled: boolean;
      };
    };
    BusinessAgentSkill: {
      channel?: string;
      created_at?: number;
      description?: string;
      id: string;
      skill: string;
      status?: string;
      title?: string;
    };
    BusinessAgentSkillInput: {
      description?: string;
      skill: string;
      title?: string;
    };
    BusinessAgentTestMessageResponse: {
      agent_response: string;
      conversation_id: string;
      handoff_reason?: string;
      message_id: string;
      no_response_reason?: string;
      product_variant_ids?: string[];
      quick_replies?: string[];
      timestamp?: number;
    };
    BusinessAgentUiSkill: {
      component_type: string;
      created_at?: number;
      flow_id?: number;
      id: string;
      instruction: string;
      status: string;
      title: string;
      updated_at?: number;
    };
    BusinessAgentUiSkillInput: {
      component_type: "carousel_multi_quick_reply" | "carousel_quick_reply" | "carousel_url" | "catalog_message" | "cta_url" | "document" | "flow" | "image" | "interactive_list" | "interactive_reply_buttons" | "location" | "location_request" | "multi_product" | "video";
      flow_id?: number;
      instruction: string;
      status: "enabled" | "disabled";
      title: string;
    };
    BusinessAgentWebsite: {
      crawl_error?: string;
      crawl_status?: string;
      created_at?: number;
      excluded_sub_domains?: string[];
      excluded_url_patterns?: string[];
      id: string;
      included_sub_domains?: string[];
      included_url_patterns?: string[];
      last_crawled_at?: number;
      pages_crawled?: number;
      single_urls?: string[];
      url: string;
    };
    BusinessAgentWebsiteInput: {
      excluded_sub_domains?: string[];
      excluded_url_patterns?: string[];
      included_sub_domains?: string[];
      included_url_patterns?: string[];
      single_urls?: string[];
      url: string;
    };
    CalendarAvailabilityDataDto: {
      timeSlots: components['schemas']["CalendarTimeSlotDto"][];
    };
    CalendarAvailabilityParticipantDto: {
      accountId: string;
      openHours?: components['schemas']["CalendarOpenHoursDto"][];
    };
    CalendarAvailabilityRequestDto: {
      buffer?: components['schemas']["CalendarBufferDto"];
      defaultOpenHours?: components['schemas']["CalendarOpenHoursDto"][];
      durationMinutes: number;
      from: string;
      intervalMinutes?: number;
      method?: "collective" | "max_availability";
      participants: components['schemas']["CalendarAvailabilityParticipantDto"][];
      roundTo?: number;
      to: string;
    };
    CalendarAvailabilityResponseDto: {
      data: components['schemas']["CalendarAvailabilityDataDto"];
    };
    CalendarBufferDto: {
      after?: number;
      before?: number;
    };
    CalendarBusyBlockDto: {
      end: string;
      start: string;
    };
    CalendarConferencingDto: {
      provider: "google_meet" | "teams" | "other";
      url: string;
    };
    CalendarDeletedDto: {
      deleted: boolean;
      id: string;
    };
    CalendarDeletedResponseDto: {
      data: components['schemas']["CalendarDeletedDto"];
    };
    CalendarDto: {
      accountId: string;
      color: string | null;
      id: string;
      name: string;
      primary: boolean;
      provider: "google" | "microsoft";
      readOnly: boolean;
      timezone: string | null;
    };
    CalendarEventDto: {
      accountId: string;
      allDay: boolean;
      busy: boolean;
      calendarId: string;
      conferencing: components['schemas']["CalendarConferencingDto"] | null;
      createdAt: string | null;
      description: string | null;
      end: string;
      htmlLink: string | null;
      icalUid: string | null;
      id: string;
      location: string | null;
      masterEventId: string | null;
      metadata: Record<string, string>;
      organizer: components['schemas']["CalendarPersonDto"] | null;
      originalStart: string | null;
      participants: components['schemas']["CalendarParticipantDto"][];
      provider: "google" | "microsoft";
      readOnly: boolean;
      recurrence: string[] | null;
      reminders: components['schemas']["CalendarRemindersDto"];
      start: string;
      status: "confirmed" | "tentative" | "cancelled";
      timezone: string | null;
      title: string;
      type: "single" | "series" | "occurrence" | "exception";
      updatedAt: string | null;
      visibility: "default" | "public" | "private";
    };
    CalendarEventListResponseDto: {
      data: components['schemas']["CalendarEventDto"][];
      pagination: components['schemas']["CalendarPaginationDto"];
    };
    CalendarEventResponseDto: {
      data: components['schemas']["CalendarEventDto"];
    };
    CalendarFreeBusyAccountDto: {
      accountId: string;
      busy: components['schemas']["CalendarBusyBlockDto"][] | null;
      calendars: components['schemas']["CalendarFreeBusyCalendarDto"][];
      error?: components['schemas']["CalendarFreeBusyErrorDto"];
      from: string;
      people: components['schemas']["CalendarFreeBusyPersonDto"][];
      to: string;
    };
    CalendarFreeBusyCalendarDto: {
      busy: components['schemas']["CalendarBusyBlockDto"][];
      error?: components['schemas']["CalendarFreeBusyErrorDto"];
      id: string;
    };
    CalendarFreeBusyErrorDto: {
      code: string;
      message: string;
    };
    CalendarFreeBusyPersonDto: {
      busy: components['schemas']["CalendarBusyBlockDto"][];
      email: string;
      error?: components['schemas']["CalendarFreeBusyErrorDto"];
    };
    CalendarFreeBusyRequestDto: {
      accountIds?: string[];
      accounts?: components['schemas']["CalendarFreeBusyTargetDto"][];
      from: string;
      to: string;
    };
    CalendarFreeBusyResponseDto: {
      data: components['schemas']["CalendarFreeBusyAccountDto"][];
    };
    CalendarFreeBusyTargetDto: {
      accountId: string;
      calendarIds?: string[];
      emails?: string[];
    };
    CalendarListResponseDto: {
      data: components['schemas']["CalendarDto"][];
    };
    CalendarOpenHoursDto: {
      days: number[];
      end: string;
      exdates?: string[];
      start: string;
      timezone: string;
    };
    CalendarPaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    CalendarParticipantDto: {
      comment: string | null;
      email: string;
      name: string | null;
      optional: boolean;
      organizer: boolean;
      resource: boolean;
      self: boolean;
      status: "accepted" | "declined" | "tentative" | "pending";
    };
    CalendarParticipantInputDto: {
      email: string;
      name?: string | null;
      optional?: boolean;
      resource?: boolean;
    };
    CalendarPersonDto: {
      email: string;
      name: string | null;
    };
    CalendarReminderOverrideDto: {
      method: "popup" | "email";
      minutes: number;
    };
    CalendarReminderOverrideInputDto: {
      method?: "popup" | "email";
      minutes: number;
    };
    CalendarRemindersDto: {
      overrides: components['schemas']["CalendarReminderOverrideDto"][];
      useDefault: boolean;
    };
    CalendarRemindersInputDto: {
      overrides?: components['schemas']["CalendarReminderOverrideInputDto"][];
      useDefault?: boolean;
    };
    CalendarTimeSlotDto: {
      accountIds: string[];
      from: string;
      to: string;
    };
    CallsUsageByDirectionDto: {
      inbound: components['schemas']["CallsUsageDirectionDto"];
      outbound: components['schemas']["CallsUsageDirectionDto"];
    };
    CallsUsageDirectionDto: {
      billableMinutes: number;
      completedCalls: number;
      estimatedCostUsd: number;
      failedCalls: number;
      totalCalls: number;
      totalDurationSeconds: number;
    };
    CallsUsageSummaryDto: {
      billableMinutes: number;
      byDirection: components['schemas']["CallsUsageByDirectionDto"];
      completedCalls: number;
      estimatedCostUsd: number;
      failedCalls: number;
      period: components['schemas']["TelephonyUsagePeriodDto"];
      totalCalls: number;
      totalDurationSeconds: number;
    };
    CampaignAdCapabilitiesDto: {
      partnershipAds: boolean;
    };
    CampaignAdCreatorDto: {
      ads: number;
      clicks: number;
      cpaCents: number | null;
      creator: components['schemas']["CreatorRefDto"];
      ctr: number | null;
      impressions: number;
      participantId: string;
      posts: number;
      purchaseValueCents: number;
      purchases: number;
      rank: number;
      roas: number | null;
      spendCents: number;
    };
    CampaignAdDto: {
      id: string;
      name: string;
      platformAdId: string | null;
      status: string;
    };
    CampaignAdLaunchDto: {
      adId: string | null;
      error: string | null;
      identity: "brand" | "creator";
      placementKey: string;
      status: "launching" | "launched" | "failed";
      updatedAt: string;
    };
    CampaignAdLaunchResultDto: {
      adId: string | null;
      error: string | null;
      identity: "brand" | "creator";
      outcome: "launched" | "already_launched" | "in_progress" | "failed";
      submissionId: string;
    };
    CampaignAdSubmissionDto: {
      ads: components['schemas']["CampaignAdDto"][];
      creator: components['schemas']["CreatorRefDto"];
      launches: components['schemas']["CampaignAdLaunchDto"][];
      participantId: string;
      platform: string;
      platformPostId: string;
      results: components['schemas']["CreatorCampaignAdResultFiguresDto"];
      submissionId: string;
    };
    CampaignAdjustmentDto: {
      actor: string;
      amountCents: number;
      cause: string;
      createdAt: string;
      id: string;
      kind: "adjustment";
      participantId: string;
    };
    CampaignBalancesDto: {
      accruing: number;
      owed: number;
      payable: number;
      settled: number;
      settling: number;
    };
    CampaignCapsDto: {
      maxAccountsPerParticipant?: number;
      maxParticipants?: number;
      maxSubmissionsPerParticipantPerDay?: number;
    };
    CampaignDraftCommentDto: {
      atMs: number | null;
      body: string;
      createdAt: string;
      id: string;
    };
    CampaignDraftCountsDto: {
      approved: number;
      rejected: number;
      revision_requested: number;
      submitted: number;
    };
    CampaignDraftDto: {
      campaignId: string;
      caption: string;
      chainId: string;
      comments: components['schemas']["CampaignDraftCommentDto"][];
      creator: components['schemas']["CreatorRefDto"];
      id: string;
      mediaType: "video" | "image";
      mediaUrl: string;
      participantId: string;
      reviewNote: string | null;
      reviewedAt: string | null;
      revisionOf: string | null;
      status: "submitted" | "approved" | "revision_requested" | "rejected";
      submissionId: string | null;
      submittedAt: string;
      version: number;
    };
    CampaignLedgerEntryDto: {
      actor: string;
      amountCents: number;
      cause: string;
      createdAt: string;
      credit: components['schemas']["CampaignLedgerSideDto"];
      debit: components['schemas']["CampaignLedgerSideDto"];
      externalReference: string | null;
      holdUntil: string | null;
      id: string;
      kind: string;
      referenceId: string | null;
      referenceType: string | null;
      releasedByEntryId: string | null;
      reversesEntryId: string | null;
    };
    CampaignLedgerSideDto: {
      bucket: string;
      scopeId: string;
      scopeType: "campaign" | "participant";
    };
    CampaignManagerFloodlightReportResponseDto: {
      data: components['schemas']["CampaignManagerFloodlightRowDto"][];
      meta: components['schemas']["CampaignManagerReportMetaDto"];
      status: "ready";
    };
    CampaignManagerFloodlightRowDto: {
      activityId: string;
      activityName: string;
      clickThroughConversions: number;
      date: string;
      revenue: number;
      totalConversions: number;
      viewThroughConversions: number;
    };
    CampaignManagerProfileDto: {
      accountId: string;
      accountName: string;
      profileId: string;
    };
    CampaignManagerProfilesResponseDto: {
      profiles: components['schemas']["CampaignManagerProfileDto"][];
    };
    CampaignManagerReportMetaDto: {
      accountId: string;
      advertiserId?: string;
      cmProfileId: string;
      floodlightConfigurationId?: string;
      fromDate: string;
      kind: "standard" | "floodlight";
      toDate: string;
    };
    CampaignManagerReportProcessingDto: {
      meta: components['schemas']["CampaignManagerReportMetaDto"];
      retryAfterSeconds: number;
      status: "processing";
    };
    CampaignManagerSelectProfileDto: {
      cmProfileId: string;
      pendingDataToken: string;
      redirect_url?: string;
    };
    CampaignManagerStandardReportResponseDto: {
      data: components['schemas']["CampaignManagerStandardRowDto"][];
      meta: components['schemas']["CampaignManagerReportMetaDto"];
      status: "ready";
    };
    CampaignManagerStandardRowDto: {
      campaignId: string;
      campaignName: string;
      clicks: number;
      date: string;
      impressions: number;
      mediaCost: number;
      totalConversions: number;
    };
    CampaignMetricsResponseDto: {
      data: components['schemas']["CampaignMetricsRowDto"][];
      meta: components['schemas']["MetricsMetaDto"];
      pagination: components['schemas']["PlatformQueryPaginationDto"];
    };
    CampaignMetricsRowDto: {
      adAccountId: string;
      campaignId: string;
      currency: string;
      daily?: components['schemas']["AdSelectedMetricsDayDto"][];
      metrics: components['schemas']["AdSelectedMetricsDto"];
      name: string | null;
      platform: string;
    };
    CampaignOrderDto: {
      attributionType: "campaign_id" | "promo_code" | "creator_link";
      campaignId: string;
      country: string | null;
      currency: string | null;
      eventId: string;
      id: string;
      occurredAt: string;
      participantId: string | null;
      promoCode: string | null;
      receivedAt: string;
      source: string;
      sourceUrl: string | null;
      value: number | null;
    };
    CampaignParticipantAccountDto: {
      accountId: string;
      platform: string | null;
      username: string | null;
      verifiedAt: string | null;
    };
    CampaignParticipantDto: {
      accounts: components['schemas']["CampaignParticipantAccountDto"][];
      balances: components['schemas']["CampaignBalancesDto"];
      campaignId: string;
      creator: components['schemas']["CreatorPersonDto"];
      flags: components['schemas']["CampaignParticipantFlagDto"][];
      id: string;
      joinedAt: string | null;
      payout: components['schemas']["CampaignPayoutSetupDto"];
      status: "invited" | "pending" | "active" | "suspended" | "removed" | "denied";
      submissionCounts: components['schemas']["CampaignSubmissionCountsDto"];
    };
    CampaignParticipantFlagDto: {
      code: string;
      detail: string;
      raisedAt: string;
    };
    CampaignPayableDto: {
      creator: components['schemas']["CreatorNameDto"];
      entries: string[];
      participantId: string;
      payableCents: number;
    };
    CampaignPayoutSetupDto: {
      country: string | null;
      status: "not_started";
    };
    CampaignReportBucketDto: {
      count: number;
      from: number;
      to: number;
    };
    CampaignReportDto: {
      authenticity: components['schemas']["CampaignReportBucketDto"][];
      engagements: number;
      participants: components['schemas']["CampaignReportParticipantDto"][];
      spend: components['schemas']["CampaignReportSpendDto"];
      submissions: components['schemas']["CampaignSubmissionCountsDto"];
      views: components['schemas']["CampaignReportViewsDto"];
    };
    CampaignReportParticipantDto: {
      creator: components['schemas']["CreatorNameDto"];
      participantId: string;
      payableCents: number;
      settledCents: number;
      settlingCents: number;
    };
    CampaignReportSpendDto: {
      budgetCents: number;
      consumedCents: number;
      settledCents: number;
    };
    CampaignReportViewsDto: {
      eligible: number;
      paid: number;
      total: number;
    };
    CampaignResultConversionActionsDto: {
      conversionActions: components['schemas']["GoogleResultActionDto"][];
    };
    CampaignResultDto: {
      adAccountId: string;
      campaignId: string;
      platform: string;
      values: Record<string, number>;
    };
    CampaignResultEventsDto: {
      eventNames: string[];
    };
    CampaignResultEventsRequestDto: {
      eventNames: string[] | null;
    };
    CampaignResultListDto: {
      campaigns: components['schemas']["CampaignResultDto"][];
      fromDate: string;
      model: string;
      nextCursor: string | null;
      toDate: string;
    };
    CampaignResultMetricDto: {
      builtIn: boolean;
      currency: string | null;
      formula: string | null;
      key: string;
      kind: "count" | "money" | "percent" | "ratio";
      label: string;
    };
    CampaignResultMetricListDto: {
      metrics: components['schemas']["CampaignResultMetricDto"][];
    };
    CampaignResultMetricRequestDto: {
      currency?: string | null;
      formula?: string | null;
      kind: "count" | "money" | "percent" | "ratio";
      label: string;
    };
    CampaignResultMetricResponseDto: {
      metric: components['schemas']["CampaignResultMetricDto"];
    };
    CampaignResultProfitDto: {
      costPerOrder: number | null;
      marginPercent: number | null;
    };
    CampaignResultProfitRequestDto: {
      costPerOrder?: number | null;
      marginPercent: number | null;
    };
    CampaignResultRowDto: {
      adAccountId?: string;
      campaignId?: string;
      campaignName?: string;
      date: string;
      utmCampaign?: string;
      values: Record<string, number>;
    };
    CampaignResultTotalsDto: {
      fromDate: string;
      model: string;
      toDate: string;
      totals: Record<string, number>;
    };
    CampaignResultUnmatchedDto: {
      campaign: string;
      index: number;
      reason: "no_campaign" | "ambiguous";
    };
    CampaignResultUploadDto: {
      completedAt: string | null;
      createdAt: string;
      failureReason: string | null;
      rowsMatched: number;
      rowsReceived: number;
      rowsUnmatched: number;
      source: "api" | "csv" | "hubspot";
      status: "queued" | "done" | "failed";
      unmatched: components['schemas']["CampaignResultUnmatchedDto"][];
      uploadId: string;
    };
    CampaignSampleCountsDto: {
      approved: number;
      declined: number;
      pending: number;
      shipped: number;
    };
    CampaignSampleDto: {
      approvedAt: string | null;
      campaignId: string;
      contentDueAt: string | null;
      contentOwed: boolean;
      creator: components['schemas']["CreatorRefDto"];
      declineReason: string | null;
      discountCode: string | null;
      id: string;
      note: string | null;
      participantId: string;
      productId: string;
      productTitle: string;
      requestedAt: string;
      shippedAt: string | null;
      shippingAddress?: {
        city: string;
        country: string;
        line1: string;
        line2?: string;
        name: string;
        phone?: string;
        postalCode: string;
        region?: string;
      };
      status: "pending" | "approved" | "shipped" | "declined";
      storeAccountId: string;
      trackingUrl: string | null;
      variantId: string | null;
      variantTitle: string | null;
    };
    CampaignSampleProductDto: {
      imageUrl: string | null;
      productId: string;
      title: string;
      variants: components['schemas']["CampaignSampleVariantDto"][];
    };
    CampaignSampleVariantDto: {
      id: string;
      title: string;
    };
    CampaignSettlementDto: {
      amountCents: number;
      entryId: string;
      externalReference: string | null;
      participantId: string;
      payableCents: number;
      settledAt: string;
    };
    CampaignSubmissionCountsDto: {
      approved: number;
      expired: number;
      pending_review: number;
      received: number;
      rejected: number;
      tracking: number;
      withdrawn: number;
    };
    CampaignSubmissionDetailDto: {
      accountId: string | null;
      accruedCents: number;
      approvedCents: number;
      authenticity: Record<string, unknown> | null;
      authenticityConfidence: number | null;
      authenticityScore: number | null;
      campaignId: string;
      createdAt: string;
      creator: components['schemas']["CreatorRefDto"];
      creatorId: string;
      draftId: string | null;
      earnedCents: number;
      engagementsLatest: number | null;
      externalPostId: string | null;
      flags: components['schemas']["CampaignParticipantFlagDto"][];
      hasSparkCode: boolean;
      id: string;
      lastAccruedViews: number;
      mediaHash: string | null;
      paidOutCents: number;
      paidViewsReadAt: string | null;
      participantId: string;
      platform: "instagram" | "facebook" | "threads" | "tiktok";
      platformPostId: string;
      platformPostUrl: string | null;
      post: components['schemas']["CampaignSubmissionPostDto"];
      postPublishedAt: string | null;
      rejectReason: string | null;
      releasedCents: number;
      reviewRound: number;
      reviewedAt: string | null;
      reviewedBy: string | null;
      samples: components['schemas']["CampaignSubmissionSampleDto"][];
      status: "received" | "tracking" | "pending_review" | "approved" | "rejected" | "expired" | "withdrawn";
      submittedAt: string;
      trackingWindowId: string | null;
      updatedAt: string;
      viewsAtSubmission: number | null;
      viewsEligible: number | null;
      viewsLatest: number | null;
      viewsPaid: number | null;
      window: components['schemas']["CampaignSubmissionWindowDto"];
    };
    CampaignSubmissionDto: {
      accountId: string | null;
      accruedCents: number;
      approvedCents: number;
      authenticity: Record<string, unknown> | null;
      authenticityConfidence: number | null;
      authenticityScore: number | null;
      campaignId: string;
      createdAt: string;
      creator: components['schemas']["CreatorRefDto"];
      creatorId: string;
      draftId: string | null;
      earnedCents: number;
      engagementsLatest: number | null;
      externalPostId: string | null;
      flags: components['schemas']["CampaignParticipantFlagDto"][];
      hasSparkCode: boolean;
      id: string;
      lastAccruedViews: number;
      mediaHash: string | null;
      paidOutCents: number;
      paidViewsReadAt: string | null;
      participantId: string;
      platform: "instagram" | "facebook" | "threads" | "tiktok";
      platformPostId: string;
      platformPostUrl: string | null;
      post: components['schemas']["CampaignSubmissionPostDto"];
      postPublishedAt: string | null;
      rejectReason: string | null;
      releasedCents: number;
      reviewRound: number;
      reviewedAt: string | null;
      reviewedBy: string | null;
      status: "received" | "tracking" | "pending_review" | "approved" | "rejected" | "expired" | "withdrawn";
      submittedAt: string;
      trackingWindowId: string | null;
      updatedAt: string;
      viewsAtSubmission: number | null;
      viewsEligible: number | null;
      viewsLatest: number | null;
      viewsPaid: number | null;
      window: components['schemas']["CampaignSubmissionWindowDto"];
    };
    CampaignSubmissionPostDto: {
      accountHandle: string | null;
      caption: string | null;
      publishedAt: string;
      thumbnailUrl: string | null;
    };
    CampaignSubmissionSampleDto: {
      comments: number;
      likes: number;
      saves: number;
      shares: number;
      syncedAt: string;
      views: number;
    };
    CampaignSubmissionWindowDto: {
      endsAt: string;
      id: string;
      status: "open" | "completed" | "cancelled";
    };
    CanonicalAccountHealthEntryDto: {
      accountId?: string;
      canPost?: boolean;
      displayName?: string;
      issues?: string[];
      needsReconnect?: boolean;
      platform?: string;
      postingDelay?: components['schemas']["AccountHealthPostingDelayDto"] | null;
      profileId?: string;
      providerError?: components['schemas']["AccountHealthProviderErrorDto"] | null;
      refreshTokenPresent?: boolean | null;
      status?: "healthy" | "warning" | "error";
      tokenExpiresAt?: string | null;
      tokenRefreshStatus?: "supported" | "not_supported" | "failing" | "unknown";
      tokenRefreshSupported?: boolean;
      tokenValid?: boolean;
    };
    CanonicalWebhookLogDto: {
      attemptNumber: number;
      createdAt: string;
      errorMessage: string | null;
      eventId: string;
      responseBody: string | null;
      responseTime: number | null;
      status: "success" | "failed";
      statusCode: number | null;
      url: string;
      webhookId: string;
      webhookName: string;
    };
    CanonicalWebhookLogsPaginationDto: {
      hasMore: boolean;
      limit: number;
      pages: number;
      skip: number;
      total: number;
    };
    CanonicalWebhookLogsResponseDto: {
      logs: components['schemas']["CanonicalWebhookLogDto"][];
      pagination: components['schemas']["CanonicalWebhookLogsPaginationDto"];
    };
    CanonicalWebhookTestDto: {
      webhookId: string;
    };
    CapabilityCarouselDto: {
      maxItems: number;
      mixedMedia: boolean;
    };
    CapabilityDocumentDto: {
      formats: string[];
      maxBytes: number;
      maxCount: number;
    };
    CapabilityImageDto: {
      formats: string[];
      maxBytes: number;
      maxCount: number;
    };
    CapabilityTextDto: {
      maxLength: number;
    };
    CapabilityVideoDto: {
      aspectRatios: string[];
      formats: string[];
      maxBytes: number;
      maxDurationSec: number;
      minDurationSec: number;
    };
    CatalogEntityDto: {
      attributions: string[];
      defaultRangeDays: number | null;
      entity: "ads" | "campaigns" | "ad-sets" | "posts" | "accounts" | "insights" | "inbox";
      granularities: string[];
      groupBy: string[];
      includes: string[];
      maxRangeDays: number;
      maxScopeIds: Record<string, number>;
      maxSortedRows: number | null;
      metrics: components['schemas']["CatalogMetricDto"][];
      origins: string[];
      path: string;
      requiredScope: string[];
      sorts: string[];
    };
    CatalogMetricDto: {
      additive: boolean;
      description: string;
      freshness: string;
      granularities: string[];
      name: string;
      platforms: string[];
      source: "stored" | "live";
      unit: "count" | "money" | "percent" | "position" | "ratio" | "seconds";
    };
    CatalogOperationDto: {
      access: "read" | "write";
      body: components['schemas']["OperationBodyDto"] | null;
      description: string;
      method: "GET" | "HEAD" | "POST" | "PUT" | "PATCH" | "DELETE";
      operationId: string;
      path: string;
      pathParams: components['schemas']["OperationParameterDto"][];
      queryParams: components['schemas']["OperationParameterDto"][];
      summary: string;
      tags: string[];
    };
    ChangePasswordDto: {
      currentPassword: string;
      newPassword: string;
    };
    ChargebeeCredentialsRequestDto: {
      apiKey: string;
      name?: string;
      profileId: string;
      redirect_url?: string;
      site: string;
    };
    CheckTrackingSiteHostnameDto: {
      hostname?: string;
    };
    CheckVerificationDto: {
      code: string;
    };
    CheckVerificationResponseDto: {
      attempts: number;
      channel: "sms" | "whatsapp";
      createdAt: string;
      deliveryErrorCode: number | null;
      deliveryStatus: "delivered" | "read" | "failed" | null;
      expiresAt: string;
      id: string;
      lastSentAt: string | null;
      maxAttempts: number;
      resend?: boolean;
      sendCount: number;
      status: "pending" | "approved" | "expired" | "max_attempts_reached" | "canceled" | "delivery_failed";
      to: string;
      valid: boolean;
    };
    CliDeviceUserCodeDto: {
      userCode: string;
    };
    CommentAutomationDeleteResponseDto: {
      message: string;
      success: true;
    };
    CommentAutomationDto: {
      accountId: string;
      alsoMatchInDms: boolean;
      audience: Record<string, unknown> | null;
      buttons: Record<string, unknown>[] | null;
      clickTag: string | null;
      commentReply: string | null;
      commentReplyDelaySeconds: number;
      commentReplyVariations: string[] | null;
      createdAt: string;
      dmDelaySeconds: number;
      dmMessage: string;
      dmMessageVariations: string[] | null;
      excludeKeywords: string[] | null;
      followGate: Record<string, unknown> | null;
      id: string;
      isActive: boolean;
      keywords: string[] | null;
      likeComment: boolean;
      linkTracking: boolean;
      matchMode: string | null;
      name: string;
      platformPostId: string | null;
      postId: string | null;
      postTitle: string | null;
      profileId: string;
      sendDm: boolean;
      stats: components['schemas']["CommentAutomationStatsDto"];
      template: Record<string, unknown> | null;
      trigger: string | null;
      typoTolerance: boolean;
      updatedAt: string;
    };
    CommentAutomationListResponseDto: {
      automations: components['schemas']["CommentAutomationDto"][];
      pagination: components['schemas']["CommentAutomationPaginationDto"];
      success: true;
    };
    CommentAutomationLogDto: {
      automationId: string;
      createdAt: string;
      id: string;
      status: "pending" | "sent" | "failed" | "skipped" | "gated";
    };
    CommentAutomationLogListResponseDto: {
      logs: components['schemas']["CommentAutomationLogDto"][];
      pagination: components['schemas']["CommentAutomationPaginationDto"];
      success: true;
    };
    CommentAutomationPaginationDto: {
      hasMore: boolean;
      limit: number;
      skip: number;
      total: number;
    };
    CommentAutomationResponseDto: {
      automation: components['schemas']["CommentAutomationDto"];
      success: true;
    };
    CommentAutomationStatsDto: {
      linkClicks: number;
      trackedSends: number;
      uniqueClicks: number;
    };
    CommentLinkTrackingDto: {
      enabled: boolean;
    };
    CommerceAddressDto: {
      city: string | null;
      company: string | null;
      countryCode: string | null;
      firstName: string | null;
      lastName: string | null;
      line1: string | null;
      line2: string | null;
      phone: string | null;
      postalCode: string | null;
      region: string | null;
    };
    CommerceAttributeDto: {
      key: string;
      value: string;
    };
    CommerceChannelDto: {
      id: string;
      name: string;
    };
    CommerceCollectionDto: {
      accountId: string;
      descriptionHtml: string | null;
      handle: string | null;
      id: string;
      image: components['schemas']["CommerceImageDto"] | null;
      platform: "shopify";
      platformData: Record<string, unknown> | null;
      productCount: number | null;
      seo: components['schemas']["CommerceSeoDto"];
      sortOrder: "manual" | "best_selling" | "alpha_asc" | "alpha_desc" | "price_asc" | "price_desc" | "created" | "created_desc" | "most_relevant";
      title: string;
      updatedAt: string | null;
    };
    CommerceCustomerDto: {
      accountId: string;
      createdAt: string;
      defaultAddress: components['schemas']["CommerceAddressDto"] | null;
      email: string | null;
      firstName: string | null;
      id: string;
      lastName: string | null;
      note: string | null;
      ordersCount: number;
      phone: string | null;
      platform: "shopify";
      tags: string[];
      totalSpent: components['schemas']["CommerceMoneyDto"];
      updatedAt: string;
    };
    CommerceDiscountDto: {
      accountId: string;
      appliesTo: components['schemas']["CommerceDiscountTargetDto"] | null;
      codeCount: number | null;
      codes: string[];
      endsAt: string | null;
      id: string;
      limitedToCustomers: boolean;
      method: "code" | "automatic";
      minimum: components['schemas']["CommerceDiscountMinimumDto"] | null;
      oncePerCustomer: boolean;
      platform: "shopify";
      platformData: Record<string, unknown> | null;
      platformStatus: string;
      startsAt: string;
      status: "active" | "scheduled" | "expired";
      summary: string;
      title: string;
      type: "percentage" | "fixed_amount" | "free_shipping" | "buy_x_get_y" | "app";
      usageCount: number;
      usageLimit: number | null;
      value: components['schemas']["CommerceDiscountValueDto"] | null;
    };
    CommerceDiscountMinimumDto: {
      amount?: components['schemas']["CommerceMoneyDto"];
      quantity?: number;
      type: "subtotal" | "quantity";
    };
    CommerceDiscountTargetDto: {
      collectionIds?: string[];
      productIds?: string[];
      type: "all" | "products" | "collections";
      variantIds?: string[];
    };
    CommerceDiscountValueDto: {
      amount?: components['schemas']["CommerceMoneyDto"];
      appliesOnEachItem?: boolean;
      percentage?: number;
      type: "percentage" | "fixed_amount";
    };
    CommerceDraftOrderDto: {
      accountId: string;
      completedAt: string | null;
      createdAt: string;
      currency: string;
      customerId: string | null;
      discountTotal: components['schemas']["CommerceMoneyDto"];
      email: string | null;
      id: string;
      invoiceSentAt: string | null;
      invoiceUrl: string | null;
      lineItems: components['schemas']["CommerceDraftOrderLineItemDto"][];
      name: string;
      note: string | null;
      orderId: string | null;
      platform: "shopify";
      shippingAddress: components['schemas']["CommerceAddressDto"] | null;
      shippingTotal: components['schemas']["CommerceMoneyDto"];
      status: "open" | "invoice_sent" | "completed";
      subtotal: components['schemas']["CommerceMoneyDto"];
      tags: string[];
      taxTotal: components['schemas']["CommerceMoneyDto"];
      total: components['schemas']["CommerceMoneyDto"];
      updatedAt: string;
    };
    CommerceDraftOrderLineItemDto: {
      id: string;
      productId: string | null;
      quantity: number;
      sku: string | null;
      title: string;
      total: components['schemas']["CommerceMoneyDto"];
      unitPrice: components['schemas']["CommerceMoneyDto"];
      variantId: string | null;
      variantTitle: string | null;
    };
    CommerceFulfillmentDto: {
      carrierName: string | null;
      deliveredAt: string | null;
      deliveryStatus: "pending" | "in_transit" | "delayed" | "out_for_delivery" | "ready_for_pickup" | "attempted_delivery" | "delivered" | "failed" | "cancelled" | null;
      estimatedDeliveryAt: string | null;
      id: string;
      inTransitAt: string | null;
      platformDeliveryStatus: string | null;
      trackingNumber: string | null;
      trackingUrl: string | null;
    };
    CommerceImageDto: {
      altText: string | null;
      id: string | null;
      url: string;
    };
    CommerceInventoryItemDto: {
      levels: components['schemas']["CommerceInventoryLevelDto"][];
      productId: string;
      sku: string | null;
      tracked: boolean;
      variantId: string;
    };
    CommerceInventoryLevelDto: {
      available: number | null;
      committed: number | null;
      incoming: number | null;
      locationId: string;
      onHand: number | null;
    };
    CommerceLocationAddressDto: {
      city: string | null;
      countryCode: string | null;
      line1: string | null;
      line2: string | null;
      phone: string | null;
      postalCode: string | null;
      region: string | null;
    };
    CommerceLocationDto: {
      address: components['schemas']["CommerceLocationAddressDto"];
      fulfillsOnlineOrders: boolean;
      id: string;
      isActive: boolean;
      name: string;
    };
    CommerceMarketDto: {
      handle: string;
      id: string;
      name: string;
      status: "active" | "draft";
      type: string;
    };
    CommerceMarketingActivityDto: {
      id: string;
      remoteId: string;
    };
    CommerceMenuDto: {
      handle: string;
      id: string;
      items: components['schemas']["CommerceMenuItemDto"][];
      title: string;
    };
    CommerceMenuItemDto: {
      id: string | null;
      items: components['schemas']["CommerceMenuItemDto"][];
      resourceId: string | null;
      title: string;
      type: "frontpage" | "collection" | "collections" | "product" | "catalog" | "page" | "blog" | "article" | "search" | "shop_policy" | "http" | "metaobject" | "customer_account_page";
      url: string | null;
    };
    CommerceMetafieldDto: {
      key: string;
      namespace: string;
      type: string;
      value: string;
    };
    CommerceMetaobjectDefinitionDto: {
      fields: components['schemas']["CommerceMetaobjectFieldDefinitionDto"][];
      id: string;
      name: string;
      type: string;
    };
    CommerceMetaobjectDto: {
      displayName: string;
      fields: components['schemas']["CommerceMetaobjectFieldDto"][];
      handle: string;
      id: string;
      type: string;
    };
    CommerceMetaobjectFieldDefinitionDto: {
      key: string;
      name: string;
      required: boolean;
      type: string;
    };
    CommerceMetaobjectFieldDto: {
      key: string;
      type: string;
      value: string | null;
    };
    CommerceMoneyDto: {
      amount: string;
      currency: string;
    };
    CommerceOrderAttributionDto: {
      customAttributes: components['schemas']["CommerceAttributeDto"][];
      firstVisit: components['schemas']["CommerceOrderVisitDto"] | null;
      lastVisit: components['schemas']["CommerceOrderVisitDto"] | null;
      ready: boolean;
    };
    CommerceOrderChargeLineDto: {
      amount: components['schemas']["CommerceMoneyDto"];
      discountTotal: components['schemas']["CommerceMoneyDto"];
      id: string;
      taxLines: components['schemas']["CommerceTaxLineDto"][];
      title: string;
    };
    CommerceOrderCustomerDto: {
      email: string | null;
      firstName: string | null;
      id: string | null;
      lastName: string | null;
      phone: string | null;
    };
    CommerceOrderDto: {
      accountId: string;
      attribution: components['schemas']["CommerceOrderAttributionDto"];
      billingAddress: components['schemas']["CommerceAddressDto"] | null;
      buyerNote: string | null;
      cancelReason: string | null;
      cancelledAt: string | null;
      createdAt: string;
      currency: string;
      customer: components['schemas']["CommerceOrderCustomerDto"];
      discountCodes: string[];
      discountTotal: components['schemas']["CommerceMoneyDto"];
      feeLines: components['schemas']["CommerceOrderChargeLineDto"][];
      fulfillments: components['schemas']["CommerceFulfillmentDto"][];
      id: string;
      lineItems: components['schemas']["CommerceOrderLineItemDto"][];
      number: string;
      paidAt: string | null;
      paymentMethods: string[];
      paymentStatus: "pending" | "authorized" | "partially_paid" | "paid" | "partially_refunded" | "refunded" | "voided" | "failed" | null;
      platform: "shopify" | "tiktokshop" | "woocommerce";
      platformData: Record<string, unknown> | null;
      platformPaymentStatus: string | null;
      platformStatus: string;
      refundedTotal: components['schemas']["CommerceMoneyDto"];
      refunds: components['schemas']["CommerceOrderRefundDto"][];
      shippingAddress: components['schemas']["CommerceAddressDto"] | null;
      shippingLines: components['schemas']["CommerceOrderChargeLineDto"][];
      shippingTotal: components['schemas']["CommerceMoneyDto"];
      status: "pending_payment" | "on_hold" | "awaiting_fulfillment" | "partially_fulfilled" | "in_transit" | "delivered" | "completed" | "cancelled";
      subtotal: components['schemas']["CommerceMoneyDto"];
      taxLines: components['schemas']["CommerceTaxLineDto"][];
      taxTotal: components['schemas']["CommerceMoneyDto"];
      taxesIncluded: boolean;
      total: components['schemas']["CommerceMoneyDto"];
      updatedAt: string;
    };
    CommerceOrderEditPreviewDto: {
      lineItems: components['schemas']["CommerceOrderEditPreviewLineDto"][];
      outstanding: components['schemas']["CommerceMoneyDto"];
      subtotal: components['schemas']["CommerceMoneyDto"];
      total: components['schemas']["CommerceMoneyDto"];
    };
    CommerceOrderEditPreviewLineDto: {
      lineItemId: string | null;
      quantity: number;
      title: string;
      unitPrice: components['schemas']["CommerceMoneyDto"];
      variantId: string | null;
    };
    CommerceOrderLineItemDto: {
      discountTotal: components['schemas']["CommerceMoneyDto"];
      id: string;
      productId: string | null;
      quantity: number;
      sku: string | null;
      subtotal: components['schemas']["CommerceMoneyDto"];
      taxLines: components['schemas']["CommerceTaxLineDto"][];
      title: string;
      total: components['schemas']["CommerceMoneyDto"];
      unitPrice: components['schemas']["CommerceMoneyDto"];
      variantId: string | null;
      variantTitle: string | null;
    };
    CommerceOrderRefundDto: {
      amount: components['schemas']["CommerceMoneyDto"];
      createdAt: string | null;
      id: string;
      lineItems: components['schemas']["CommerceRefundLineItemDto"][];
      note: string | null;
    };
    CommerceOrderVisitDto: {
      landingUrl: string | null;
      occurredAt: string | null;
      referrerUrl: string | null;
      source: string | null;
      sourceType: string | null;
      utm: components['schemas']["CommerceUtmDto"] | null;
    };
    CommercePageDto: {
      accountId: string;
      bodyHtml: string;
      createdAt: string | null;
      handle: string;
      id: string;
      isPublished: boolean;
      platform: "shopify";
      publishedAt: string | null;
      title: string;
      updatedAt: string | null;
    };
    CommercePriceListDto: {
      currency: string;
      id: string;
      name: string;
    };
    CommerceProductDto: {
      accountId: string;
      createdAt: string | null;
      descriptionHtml: string | null;
      featuredImage: components['schemas']["CommerceImageDto"] | null;
      handle: string | null;
      id: string;
      images: components['schemas']["CommerceImageDto"][];
      options: components['schemas']["CommerceProductOptionDto"][];
      platform: "shopify" | "tiktokshop" | "woocommerce";
      platformData: Record<string, unknown> | null;
      platformStatus: string;
      productType: string | null;
      publishedAt: string | null;
      seo: components['schemas']["CommerceSeoDto"];
      status: "active" | "draft" | "pending_review" | "rejected" | "inactive" | "archived" | "deleted";
      tags: string[];
      title: string;
      totalInventory: number | null;
      updatedAt: string | null;
      url: string | null;
      variants: components['schemas']["CommerceVariantDto"][];
      vendor: string | null;
    };
    CommerceProductFailureDto: {
      message: string;
      productId: string;
    };
    CommerceProductOptionDto: {
      name: string;
      values: string[];
    };
    CommerceRedirectDto: {
      id: string;
      path: string;
      target: string;
    };
    CommerceRefundLineItemDto: {
      amount: components['schemas']["CommerceMoneyDto"];
      lineItemId: string;
      quantity: number;
    };
    CommerceRefundPreviewDto: {
      amount: components['schemas']["CommerceMoneyDto"];
      lineItems: components['schemas']["CommerceRefundPreviewLineDto"][];
      maximumRefundable: components['schemas']["CommerceMoneyDto"];
      shipping: components['schemas']["CommerceMoneyDto"];
      subtotal: components['schemas']["CommerceMoneyDto"];
      tax: components['schemas']["CommerceMoneyDto"];
      transactions: components['schemas']["CommerceRefundPreviewTransactionDto"][];
    };
    CommerceRefundPreviewLineDto: {
      amount: components['schemas']["CommerceMoneyDto"];
      lineItemId: string;
      quantity: number;
      restock: "none" | "restock";
    };
    CommerceRefundPreviewTransactionDto: {
      amount: components['schemas']["CommerceMoneyDto"];
      gateway: string | null;
    };
    CommerceSeoDto: {
      description: string | null;
      title: string | null;
    };
    CommerceStoreDto: {
      accountId: string;
      capabilities: Array<"products.read" | "products.create" | "products.update" | "products.status" | "products.price" | "products.variants" | "products.images" | "products.images_remove" | "collections.read" | "collections.write" | "collections.metafields" | "metafields.read" | "metafields.write" | "pages.read" | "pages.write" | "inventory.read" | "inventory.write" | "channels.read" | "channels.write" | "discounts.read" | "discounts.write" | "discounts.codes" | "navigation.read" | "navigation.write" | "metaobjects.read" | "metaobjects.write" | "markets.read" | "markets.write" | "marketing.write" | "orders.read" | "customers.read" | "orders.update" | "orders.refund" | "orders.cancel" | "orders.edit" | "draft_orders.read" | "draft_orders.write">;
      country: string | null;
      currency: string;
      domain: string;
      grantPermissionsUrl: string | null;
      missingCapabilities: Array<"products.read" | "products.create" | "products.update" | "products.status" | "products.price" | "products.variants" | "products.images" | "products.images_remove" | "collections.read" | "collections.write" | "collections.metafields" | "metafields.read" | "metafields.write" | "pages.read" | "pages.write" | "inventory.read" | "inventory.write" | "channels.read" | "channels.write" | "discounts.read" | "discounts.write" | "discounts.codes" | "navigation.read" | "navigation.write" | "metaobjects.read" | "metaobjects.write" | "markets.read" | "markets.write" | "marketing.write" | "orders.read" | "customers.read" | "orders.update" | "orders.refund" | "orders.cancel" | "orders.edit" | "draft_orders.read" | "draft_orders.write">;
      name: string;
      platform: "shopify" | "tiktokshop" | "woocommerce";
      url: string | null;
    };
    CommerceTagFailureDto: {
      id: string;
      message: string;
    };
    CommerceTaxLineDto: {
      amount: components['schemas']["CommerceMoneyDto"];
      ratePercent: number | null;
      title: string;
    };
    CommerceUtmDto: {
      campaign: string | null;
      content: string | null;
      medium: string | null;
      source: string | null;
      term: string | null;
    };
    CommerceValidationIssueDto: {
      code: string;
      field: string | null;
      message: string;
    };
    CommerceVariantDto: {
      availableForSale: boolean | null;
      barcode: string | null;
      compareAtPrice: components['schemas']["CommerceMoneyDto"] | null;
      id: string;
      inventoryQuantity: number | null;
      options: components['schemas']["CommerceVariantOptionDto"][];
      price: components['schemas']["CommerceMoneyDto"];
      sku: string | null;
      title: string;
    };
    CommerceVariantOptionDto: {
      name: string;
      value: string;
    };
    CompleteMediaUploadLinkDto: {
      mediaId: string;
      token: string;
    };
    CompleteTwoFactorLoginDto: {
      challengeToken: string;
      code?: string;
      recoveryCode?: string;
    };
    ConfigureTikTokAdsBrandIdentityDto: {
      accountId: string;
      displayName: string;
      imageUrl: string;
    };
    ConfirmTwoFactorEnrollmentDto: {
      code: string;
    };
    ConnectAppleAdsCredentialsDto: {
      accountId?: string;
      clientId: string;
      keyId: string;
      name?: string;
      privateKey: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
      teamId: string;
    };
    ConnectAttemptDto: {
      state: string;
    };
    ConnectAttemptErrorDto: {
      code: string;
      message: string;
    };
    ConnectAttemptResponseDto: {
      accountId?: string;
      error?: components['schemas']["ConnectAttemptErrorDto"];
      pendingConnectionId?: string;
      platform: string;
      profileId: string;
      status: "processing" | "complete" | "pending_selection" | "restart_required" | "failed";
    };
    ConnectAuthorizeDto: {
      accountId?: string;
      instanceUrl?: string;
      loginMethod?: "instagram_login" | "facebook_login";
      mailboxAreas?: Array<"email" | "calendar" | "files" | "contacts" | "directory" | "shared_mailboxes">;
      platform: string;
      profileId: string;
      purpose?: "meta_ads";
      redirectUrl: string;
    };
    ConnectAuthorizeResponseDto: {
      authorizationUrl: string;
      oauthToken?: string;
      state: string;
    };
    ConnectCallbackCompatibilityDto: {
      code: string;
      oauthToken?: string;
      profileId: string;
      state: string;
    };
    ConnectCompleteDto: {
      code: string;
      oauthToken?: string;
      state: string;
    };
    ConnectCompleteResponseDto: {
      accountId: string;
      displayName: string;
      platform: string;
      platformAccountId: string;
      profileId: string;
      status: string;
    };
    ConnectCredentialsDto: {
      accountId?: string;
      credentials: Record<string, string>;
      platform: string;
      profileId: string;
    };
    ConnectHandoffAccountDto: {
      id: string;
      profileId: string;
      username: string;
    };
    ConnectHandoffDto: {
      accounts: components['schemas']["ConnectHandoffAccountDto"][];
      error: components['schemas']["ConnectHandoffErrorDto"] | null;
      id: string;
      platform: string | null;
      status: "waiting" | "opened" | "connected" | "failed" | "expired";
    };
    ConnectHandoffErrorDto: {
      code: string;
      details: Record<string, string>;
      message: string | null;
    };
    ConnectHandoffLinkDto: {
      expiresAt: string;
      id: string;
      url: string;
    };
    ConnectMetaAdsBindingDto: {
      accountId: string;
      adAccountId: string;
      profileId: string;
    };
    ConnectPendingCompatibilityResponseDto: {
      expiresAt: string;
      hasMore: boolean;
      nextCursor: string | null;
      pendingConnectionId: string;
      pendingDataToken: string | string;
      platform: string;
      profileId: string;
      resources: components['schemas']["ConnectResourceDto"][];
    };
    ConnectPendingCompleteDto: {
      resourceId: string;
    };
    ConnectPendingResourcePageDto: {
      data: components['schemas']["ConnectResourceDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    ConnectPendingResponseDto: {
      expiresAt: string;
      hasMore: boolean;
      nextCursor: string | null;
      pendingConnectionId: string;
      platform: string;
      profileId: string;
      resources: components['schemas']["ConnectResourceDto"][];
    };
    ConnectResourceDto: {
      id: string;
      name: string;
      type: string;
    };
    ConnectUrlCompatibilityResponseDto: {
      authUrl: string;
      state: string;
    };
    ConnectedAppDto: {
      authorizedAt: string | null;
      clientId: string;
      clientName: string;
      lastUsedAt: string | null;
      logoUri: string | null;
      redirectHost: string | null;
      scopes: string[];
      tokenCount: number;
    };
    ConnectedAppListDto: {
      connectedApps: components['schemas']["ConnectedAppDto"][];
    };
    ConnectedMessagingAccountDto: {
      accountId: string;
      displayName: string;
      isActive: boolean;
      platform: "line" | "wechat" | "viber";
      username: string;
    };
    ConnectionInviteDto: {
      accountId: string | null;
      createdAt: string;
      expiresAt: string;
      id: string;
      loginMethod: "instagram_login" | "facebook_login" | null;
      openedAt: string | null;
      platform: string | null;
      profileId: string;
      reconnectAccountId: string | null;
      redirectUrl: string | null;
      status: "pending" | "used" | "expired" | "revoked";
      used: boolean;
    };
    ConnectionInviteListDto: {
      data: components['schemas']["ConnectionInviteDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    ContactChannelDto: {
      accountId: string;
      contactId: string;
      createdAt: string;
      displayIdentifier: string | null;
      externalId: string;
      id: string;
      platform: string;
    };
    ContactChannelListDto: {
      data: components['schemas']["ContactChannelDto"][];
    };
    ContactDeleteResponseDto: {
      message: string;
    };
    ContactDto: {
      avatarUrl: string | null;
      channels: components['schemas']["ContactChannelDto"][];
      company: string | null;
      createdAt: string;
      customFields: Record<string, unknown>;
      displayName: string | null;
      email: string | null;
      firstSeenAt: string;
      id: string;
      isBlocked: boolean;
      isSubscribed: boolean;
      locale: string | null;
      notes: string | null;
      profileId: string;
      tags: string[];
      timezone: string | null;
      updatedAt: string;
    };
    ContactFieldValueDeleteResponseDto: {
      message: string;
    };
    ContactFieldValueDto: {
      contactId: string;
      fieldId: string;
      slug: string;
      updatedAt: string;
      value: string | number | boolean;
    };
    ContactGroupDto: {
      id: string;
      memberCount: number | null;
      name: string;
      system: boolean;
      type: "group" | "folder" | "category";
    };
    ContactGroupsMetaDto: {
      accountId: string;
    };
    ContactGroupsResponseDto: {
      data: components['schemas']["ContactGroupDto"][];
      meta: components['schemas']["ContactGroupsMetaDto"];
    };
    ContactListDto: {
      data: components['schemas']["ContactDto"][];
      filters: components['schemas']["ContactListFiltersDto"];
      hasMore: boolean;
      limit?: number;
      nextCursor: string | null;
      skip?: number;
      total?: number;
    };
    ContactListFiltersDto: {
      tags: string[];
    };
    ContactSourceDto: {
      searched: boolean;
      source: "contacts";
    };
    ContactSuggestionDto: {
      company: string | null;
      email: string | null;
      emails: string[];
      jobTitle: string | null;
      name: string;
      phones: string[];
      photoUrl: string | null;
      source: "contacts";
    };
    ContactSuggestionsMetaDto: {
      accountId: string;
      sources: components['schemas']["ContactSourceDto"][];
    };
    ContactSuggestionsResponseDto: {
      data: components['schemas']["ContactSuggestionDto"][];
      meta: components['schemas']["ContactSuggestionsMetaDto"];
    };
    ContactTagListDto: {
      data: string[];
    };
    ContentAssetDto: {
      contentText: string | null;
      createdAt: string;
      description: string | null;
      folder: string | null;
      id: string;
      kind: "media" | "snippet";
      mediaId: string | null;
      mimeType: string | null;
      profileId: string;
      tags: string[];
      title: string;
      updatedAt: string;
      url: string | null;
    };
    ContentAssetResponseDto: {
      asset: components['schemas']["ContentAssetDto"];
    };
    ContentDecayBucketDto: {
      avg_pct_of_final: number;
      bucket_label: "0-6h" | "6-12h" | "12-24h" | "1-2d" | "2-7d" | "7-30d" | "30d+";
      bucket_order: number;
      post_count: number;
    };
    ContentDecayResponseDto: {
      buckets: components['schemas']["ContentDecayBucketDto"][];
    };
    ContentFormatBreakdownResponseDto: {
      formats: components['schemas']["ContentFormatRowDto"][];
      overall: components['schemas']["ContentFormatOverallDto"];
      success: boolean;
    };
    ContentFormatOverallDto: {
      avgEngagementRate: number;
    };
    ContentFormatRowDto: {
      avgEngagementRate: number;
      mediaType: "image" | "video" | "carousel" | "text";
      postCount: number;
      totalComments: number;
      totalImpressions: number;
      totalLikes: number;
      totalReach: number;
      totalSaves: number;
      totalShares: number;
      totalViews: number;
    };
    ContentRetentionResponseDto: {
      leadsRetentionDays: number | null;
      mode: "standard" | "none";
      profileIds?: string[];
    };
    ConversationAutomationHoldDto: {
      accountId: string;
      assignTo: string | null;
      conversationId: string;
      executionId: string | null;
      expiresAt: string | null;
      heldAt: string;
      id: string;
      note: string | null;
      reason: "handoff" | "operator_reply" | "manual" | "budget";
      releasedAt: string | null;
    };
    ConversationAutomationHoldResponseDto: {
      hold: components['schemas']["ConversationAutomationHoldDto"] | null;
    };
    ConversationSearchItemDto: {
      accountId: string;
      contactId: string | null;
      createdAt: string;
      id: string;
      lastSeenAt: string;
      latestMessageAt: string | null;
      latestMessageText: string | null;
      participantHandle: string | null;
      participantName: string | null;
      participantPlatformId: string;
      platform: "facebook" | "instagram" | "telegram" | "whatsapp" | "slack" | "line" | "wechat" | "imessage" | "viber";
      profileId: string;
      providerConversationId: string;
      readAt: string | null;
      status: "active" | "archived";
    };
    ConversationSearchResponseDto: {
      data: components['schemas']["ConversationSearchItemDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    ConversionAssociationBatchRequestDto: {
      adAccountId: string;
      campaignIds: string[];
    };
    ConversionAssociationBatchResponseDto: {
      failed: components['schemas']["ConversionAssociationFailureDto"][];
      platform: "linkedinads";
      succeeded: string[];
    };
    ConversionAssociationDto: {
      associatedAt: number;
      campaignId: string;
      conversionId: string;
    };
    ConversionAssociationFailureDto: {
      campaignId: string;
      reason: string;
    };
    ConversionAssociationsResponseDto: {
      associations: components['schemas']["ConversionAssociationDto"][];
      platform: "linkedinads";
    };
    ConversionAuditCheckDto: {
      detail: string;
      id: string;
      status: "pass" | "partial" | "fail" | "unknown" | "not-applicable";
      title: string;
      weight: number;
    };
    ConversionAuditConsentDto: {
      cmp: string | null;
      defaultsToDenied: boolean | null;
      googleConsentMode: "v2" | "v1" | "not-seen";
    };
    ConversionAuditFixDto: {
      compliance: boolean;
      points: number | null;
      title: string;
      why: string;
    };
    ConversionAuditMonitorCreatedDto: {
      created: boolean;
      monitor: components['schemas']["ConversionAuditMonitorDto"];
    };
    ConversionAuditMonitorDeletedDto: {
      deleted: boolean;
    };
    ConversionAuditMonitorDto: {
      createdAt: string;
      grade: string | null;
      host: string;
      id: string;
      lastAlertedAt: string | null;
      lastCheckedAt: string | null;
      nextCheckAt: string;
      reportUrl: string;
      score: number | null;
      scoreHistory: components['schemas']["ConversionAuditScoreDto"][];
    };
    ConversionAuditMonitorListDto: {
      monitors: components['schemas']["ConversionAuditMonitorDto"][];
    };
    ConversionAuditMonitorRequestDto: {
      url: string;
    };
    ConversionAuditNetworkDto: {
      key: string;
      leakPct: number | null;
      loadedBy: string | null;
      name: string;
      setup: "possible" | "not-visible" | "missing";
    };
    ConversionAuditPlatformDto: {
      browserPixel: boolean;
      estimatedLossBrowserOnly: number | null;
      events?: string[];
      fixSteps?: string[];
      ids?: string[];
      key: string;
      name: string;
      note: string;
      serverSide: boolean;
      serverTool?: string;
      status: "warn" | "missing";
    };
    ConversionAuditReportDto: {
      activePlatformCount: number;
      browserOnly: boolean;
      checks: components['schemas']["ConversionAuditCheckDto"][];
      consent: components['schemas']["ConversionAuditConsentDto"];
      consentManager: string | null;
      domain: string;
      estimatedSignalLossPct: number | null;
      grade: "A" | "B" | "C" | "D" | "F";
      limitations: string[];
      platforms: components['schemas']["ConversionAuditPlatformDto"][];
      scanMode: "static";
      scannerBlocked?: boolean;
      score: number;
      scoreRange: components['schemas']["ConversionAuditScoreRangeDto"];
      siteSignals: string[];
      summary: string;
      tagManagers: string[];
      url: string;
      visibility: "full" | "limited" | "none";
    };
    ConversionAuditResponseDto: {
      fixPrompt: string;
      networks: components['schemas']["ConversionAuditNetworkDto"][];
      publicReport: string | null;
      report: components['schemas']["ConversionAuditReportDto"];
      topFixes: components['schemas']["ConversionAuditFixDto"][];
    };
    ConversionAuditScoreDto: {
      at: string;
      score: number;
    };
    ConversionAuditScoreRangeDto: {
      high: number;
      low: number;
    };
    ConversionDestination: {
      adAccountId?: string;
      id: string;
      name: string;
      status?: "active" | "inactive";
      type?: string;
    };
    ConversionDestinationResponseDto: {
      destination: components['schemas']["ConversionDestination"];
      platform: "linkedinads";
    };
    ConversionDestinationValueDto: {
      amount: string;
      currencyCode: string;
    };
    ConversionMetricsResponseDto: {
      granularity: "ALL" | "DAILY" | "MONTHLY" | "YEARLY";
      platform: "linkedinads";
      rows: components['schemas']["ConversionMetricsRowDto"][];
    };
    ConversionMetricsRowDto: {
      end: string;
      metrics: Record<string, number | string>;
      start: string;
    };
    ConversionPathDto: {
      avgDays: number;
      conversions: number;
      revenue: number;
      sales: number;
      steps: string[];
    };
    ConversionPathsResponseDto: {
      fromDate: string;
      paths: components['schemas']["ConversionPathDto"][];
      toDate: string;
    };
    CreateAccountGroupDto: {
      accountIds: string[];
      name: string;
      profileId?: string;
    };
    CreateAdAudienceDto: {
      accountId: string;
      adAccountId: string;
      country?: string;
      customerFileSource?: string;
      dataSource?: "first_party" | "partner_provided" | "both";
      description?: string;
      engagementSource?: "page" | "instagram" | "video";
      event?: string;
      name: string;
      pixelId?: string;
      platform?: string;
      ratio?: number;
      retentionDays?: number;
      rule?: Record<string, unknown>;
      sourceAudienceId?: string;
      sourceId?: string;
      type: "customer_list" | "company_list" | "engagement" | "meta_engagement" | "website" | "website_retargeting" | "lookalike" | "saved_targeting";
    };
    CreateAdCampaignDto: {
      accountId: string;
      adAccountId: string;
      goal: "engagement" | "page_likes" | "traffic" | "awareness" | "lead_generation" | "lead_conversion" | "conversions" | "app_promotion" | "catalog_sales";
      name: string;
      specialAdCategories?: Array<"HOUSING" | "EMPLOYMENT" | "CREDIT" | "ISSUES_ELECTIONS_POLITICS" | "FINANCIAL_PRODUCTS_SERVICES" | "ONLINE_GAMBLING_AND_GAMING">;
      specialAdCategoryCountries?: string[];
      status?: "ACTIVE" | "PAUSED";
    };
    CreateAdCampaignResponseDto: {
      adAccountId: string;
      campaignId: string;
      objective: string;
      status: "ACTIVE" | "PAUSED";
    };
    CreateAdConversionDestinationRequestDto: {
      accountId: string;
      adAccountId: string;
      attributionType?: "LAST_TOUCH_BY_CAMPAIGN" | "LAST_TOUCH_BY_CONVERSION";
      autoAssociationType?: "ALL_CAMPAIGNS" | "OBJECTIVE_BASED" | "NONE";
      countingType?: "MANY_PER_CLICK" | "ONE_PER_CLICK";
      name: string;
      postClickAttributionWindowSize?: 1 | 7 | 30 | 90 | 365;
      primaryForGoal?: boolean;
      type: string;
      value?: components['schemas']["ConversionDestinationValueDto"];
      valueType?: "DYNAMIC" | "FIXED" | "NO_VALUE";
      viewThroughAttributionWindowSize?: 1 | 7 | 30 | 90 | 365;
    };
    CreateAdCreativeDto: {
      accountId: string;
      adAccountId: string;
      body: string;
      callToAction?: "LEARN_MORE" | "SHOP_NOW" | "SIGN_UP" | "BOOK_TRAVEL" | "CONTACT_US" | "DOWNLOAD" | "GET_OFFER" | "GET_QUOTE" | "SUBSCRIBE" | "WATCH_MORE" | "ADD_TO_CART" | "APPLY_NOW" | "BOOK_NOW" | "BUY_TICKETS" | "DONATE" | "DONATE_NOW" | "GET_DIRECTIONS" | "GET_SHOWTIMES" | "LISTEN_NOW" | "ORDER_NOW" | "PLAY_GAME" | "REQUEST_TIME" | "SEE_MENU" | "START_ORDER" | "INSTALL_MOBILE_APP" | "USE_APP" | "REGISTER" | "JOIN" | "ATTEND" | "REQUEST_DEMO" | "VIEW_QUOTE" | "APPLY" | "SEE_MORE" | "BUY_NOW" | "WHATSAPP_MESSAGE" | "MESSAGE_PAGE" | "CALL_NOW";
      carouselCards?: components['schemas']["AdCreativeCardDto"][];
      description?: string;
      headline: string;
      imageHash?: string;
      imageUrl?: string;
      linkUrl: string;
      name?: string;
      platform?: string;
      urlTags?: string;
    };
    CreateAdCreativeResponseDto: {
      adAccountId: string;
      creativeId: string;
    };
    CreateAdCustomConversionRequestDto: {
      accountId: string;
      adAccountId: string;
      customEventType: string;
      name: string;
      pixelId: string;
      rule: Record<string, unknown>;
    };
    CreateAdHighDemandPeriodDto: {
      accountId: string;
      adSetId?: string;
      budgetValue: number;
      budgetValueType: "ABSOLUTE" | "MULTIPLIER";
      campaignId?: string;
      currency?: string;
      recurrenceType?: "ONE_TIME" | "WEEKLY" | "MONTHLY";
      timeEnd: number;
      timeStart: number;
    };
    CreateAdHighDemandPeriodResponseDto: {
      id: string;
      objectId: string;
    };
    CreateAdInsightsReportDto: {
      accountId: string;
      actionAttributionWindows?: string[];
      actionBreakdowns?: string;
      actionReportTime?: string;
      breakdowns?: string;
      datePreset?: string;
      fields?: string;
      filtering?: {
        field: string;
        operator: string;
        [key: string]: unknown;
      }[];
      fromDate?: string;
      level?: "ad" | "adset" | "campaign" | "account";
      objectId: string;
      platform?: string;
      timeIncrement?: number | "monthly" | "all_days";
      toDate?: string;
      useUnifiedAttributionSetting?: boolean;
    };
    CreateAdInsightsReportResponseDto: {
      reportRunId: string;
    };
    CreateAdLeadFormDto: {
      accountId: string;
      followUpActionUrl?: string;
      isOptimizedForQuality?: boolean;
      locale?: string;
      name: string;
      platform?: string;
      platformSpecificData?: components['schemas']["MetaAdLeadFormPlatformDataDto"];
      privacyPolicyLinkText?: string;
      privacyPolicyUrl: string;
      questions?: components['schemas']["AdLeadFormQuestionDto"][];
      thankYouBody?: string;
      thankYouButtonText?: string;
      thankYouButtonType?: string;
      thankYouTitle?: string;
      thankYouWebsiteUrl?: string;
    };
    CreateAdLeadFormResponseDto: {
      form: components['schemas']["CreatedAdLeadFormDto"];
    };
    CreateAdRuleRequestDto: {
      accountId: string;
      actions: Record<string, unknown>[];
      adAccountId: string;
      campaignIds?: string[] | null;
      conditions: Record<string, unknown>;
      cooldownMinutes?: number;
      enabled?: boolean;
      filters?: Record<string, unknown>[];
      level: "campaign" | "adset" | "ad";
      lifecycle?: Record<string, unknown> | null;
      name: string;
      schedule?: components['schemas']["AdRuleScheduleDto"];
    };
    CreateAdValueRuleSetDto: {
      accountId: string;
      adAccountId: string;
      name: string;
      platform?: string;
      rules: components['schemas']["AdValueRuleDto"][];
    };
    CreateAdValueRuleSetResponseDto: {
      adAccountId: string;
      valueRuleSetId: string;
    };
    CreateAllowedRedirectDto: {
      redirectUri: string;
    };
    CreateApiKeyDto: {
      canCreateProfiles?: boolean;
      disabledResourceGroups?: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks" | "commerce" | "creator_campaigns" | "money" | "calendar" | "files"> | null;
      expiresIn?: number;
      name?: string | null;
      permission?: "read-write" | "read";
      profileIds?: string[];
      readOnly?: boolean;
      scope?: "full" | "profiles";
    };
    CreateBalanceHostedTopUpDto: {
      amountMicros?: number;
      amountUsd?: number;
      cancelUrl?: string;
      successUrl?: string;
    };
    CreateBalanceTopUpDto: {
      amountMicros?: number;
      amountUsd?: number;
      description?: string;
      idempotencyKey?: string;
    };
    CreateBalanceTopUpResponseDto: {
      balanceMicros: number;
      balanceUsd: string;
      replayed: boolean;
      transaction: components['schemas']["BalanceTransactionDto"];
    };
    CreateBillingCheckoutDto: {
      amountUsd: string;
    };
    CreateBlogArticleOnBlogsRequestDto: {
      content: string;
      published?: boolean;
      scheduledFor?: string;
      summary?: string;
      tags?: string[];
      targets: components['schemas']["BlogArticleTargetInputDto"][];
      title: string;
    };
    CreateBlogArticleOnBlogsResponseDto: {
      createdCount: number;
      failedCount: number;
      results: components['schemas']["BlogArticleTargetResultDto"][];
    };
    CreateBroadcastDto: {
      accountId: string;
      description?: string;
      message?: string;
      name: string;
      platform: string;
      profileId: string;
      segmentFilters?: Record<string, unknown>;
      template?: Record<string, unknown>;
    };
    CreateBroadcastRecipientImportDto: {
      contactIds?: string[];
      segment?: string;
      tags?: string[];
    };
    CreateCalendarEventDto: {
      accountId: string;
      allDay?: boolean;
      busy?: boolean;
      calendarId?: string;
      conferencing?: "google_meet" | "teams";
      description?: string;
      end?: string;
      location?: string;
      metadata?: Record<string, string>;
      notifyParticipants?: "all" | "external" | "none";
      participants?: components['schemas']["CalendarParticipantInputDto"][];
      recurrence?: string[];
      reminders?: components['schemas']["CalendarRemindersInputDto"];
      start?: string;
      timezone?: string;
      title?: string;
      visibility?: "default" | "public" | "private";
    };
    CreateCallAdDto: {
      accountId: string;
      adAccountId: string;
      adSet?: components['schemas']["AdChainAdSetDto"];
      adSetId?: string;
      ads: components['schemas']["AdChainAdDto"][];
      campaign?: components['schemas']["AdChainCampaignDto"];
      status?: "ACTIVE" | "PAUSED";
    };
    CreateCommentAutomationDto: {
      accountId: string;
      alsoMatchInDms?: boolean;
      audience?: Record<string, unknown>;
      buttons?: Record<string, unknown>[];
      clickTag?: string;
      commentReply?: string;
      commentReplyDelaySeconds?: number;
      commentReplyVariations?: string[];
      dmDelaySeconds?: number;
      dmMessage?: string;
      dmMessageVariations?: string[];
      excludeKeywords?: string[];
      followGate?: Record<string, unknown>;
      keywords?: string[];
      likeComment?: boolean;
      linkTracking?: boolean;
      matchMode?: string;
      name: string;
      platformPostId?: string;
      postId?: string;
      postTitle?: string;
      profileId: string;
      sendDm?: boolean;
      template?: Record<string, unknown>;
      trigger?: string;
      typoTolerance?: boolean;
    };
    CreateContactDto: {
      accountId?: string;
      avatarUrl?: string;
      company?: string;
      displayIdentifier?: string;
      displayName?: string;
      email?: string;
      externalId?: string;
      firstSeenAt?: string;
      isBlocked?: boolean;
      isSubscribed?: boolean;
      locale?: string;
      notes?: string;
      platform?: string;
      profileId: string;
      tags?: string[];
      timezone?: string;
    };
    CreateContentAssetDto: {
      contentText?: string | null;
      description?: string | null;
      folder?: string | null;
      kind: "media" | "snippet";
      mediaId?: string | null;
      mimeType?: string | null;
      profileId: string;
      tags?: string[];
      title: string;
      url?: string | null;
    };
    CreateConversionDestinationRequestDto: {
      adAccountId: string;
      attributionType?: "LAST_TOUCH_BY_CAMPAIGN" | "LAST_TOUCH_BY_CONVERSION";
      autoAssociationType?: "ALL_CAMPAIGNS" | "OBJECTIVE_BASED" | "NONE";
      countingType?: "MANY_PER_CLICK" | "ONE_PER_CLICK";
      name: string;
      postClickAttributionWindowSize?: 1 | 7 | 30 | 90 | 365;
      primaryForGoal?: boolean;
      type: string;
      value?: components['schemas']["ConversionDestinationValueDto"];
      valueType?: "DYNAMIC" | "FIXED" | "NO_VALUE";
      viewThroughAttributionWindowSize?: 1 | 7 | 30 | 90 | 365;
    };
    CreateConversionDestinationResponseDto: {
      destination: components['schemas']["ConversionDestination"];
      platform: "linkedinads" | "googleads";
    };
    CreateCrmActivityDto: {
      body: string;
      channel?: "whatsapp" | "sms" | "email" | "call" | "meeting" | "instagram" | "messenger" | "telegram" | "other";
      direction?: "inbound" | "outbound";
      occurredAt?: string;
      subject?: string;
    };
    CreateCrmContactDto: {
      company?: string | null;
      createAs?: "lead" | "contact";
      email?: string | null;
      firstName?: string | null;
      lastName?: string | null;
      ownerId?: string | null;
      phone?: string | null;
      properties?: Record<string, string | number | boolean | null>;
    };
    CreateCtwaAdDto: {
      accountId: string;
      adAccountId: string;
      adSet?: components['schemas']["AdChainAdSetDto"];
      adSetId?: string;
      ads: components['schemas']["AdChainAdDto"][];
      campaign?: components['schemas']["AdChainCampaignDto"];
      status?: "ACTIVE" | "PAUSED";
    };
    CreateCustomConversionDto: {
      adAccountId: string;
      customEventType: string;
      name: string;
      pixelId: string;
      rule: Record<string, unknown>;
    };
    CreateCustomDomainDto: {
      hostname: string;
    };
    CreateCustomFieldDto: {
      name: string;
      options?: string[];
      profileId: string;
      slug?: string;
      type: "text" | "number" | "date" | "boolean" | "select";
    };
    CreateEmailDraftRequestDto: {
      accountId: string;
      appendSignature?: boolean;
      attachments?: components['schemas']["EmailAttachmentInputDto"][];
      bcc?: components['schemas']["EmailAddressDto"][];
      cc?: components['schemas']["EmailAddressDto"][];
      excludeAttachmentIds?: string[];
      forwardOf?: string;
      from?: string;
      fromName?: string;
      headers?: Record<string, string>;
      html?: string;
      inReplyTo?: string;
      includeAttachments?: boolean;
      metadata?: Record<string, string>;
      replyAll?: boolean;
      replyTo?: components['schemas']["EmailAddressDto"][];
      signatureId?: string;
      subject?: string;
      text?: string;
      to?: components['schemas']["EmailAddressDto"][];
      trackLinks?: boolean;
      trackOpens?: boolean;
      trackReplies?: boolean;
    };
    CreateEmailLabelRequestDto: {
      accountId: string;
      color?: components['schemas']["EmailLabelColorDto"];
      name: string;
    };
    CreateEmailSignatureRequestDto: {
      accountId?: string;
      defaultFor?: string[];
      html: string;
      name: string;
      text?: string;
    };
    CreateFilePickerSessionDto: {
      accountId: string;
      fileIds?: string[];
      mimeTypes?: string[];
      multiselect?: boolean;
      redirectUrl?: string;
    };
    CreateFolderDto: {
      accountId: string;
      name: string;
      parentId?: string;
    };
    CreateForwardingRuleDto: {
      accountId: string;
      adAccountId?: string;
      apiSecret?: string;
      destinationId: string;
      eventNameMap?: Record<string, string>;
      eventNames?: string[];
      eventValues?: Record<string, {
        amount?: number;
        currency?: string;
        mode: "original" | "fixed" | "percent";
      }>;
      profileId: string;
      sources?: Array<"api" | "relay" | "hubspot" | "meta_leads" | "google_leads" | "linkedin_leads" | "tiktok_leads" | "shopify" | "woocommerce" | "stripe" | "paddle" | "whop" | "chargebee" | "web" | "salesforce" | "gohighlevel" | "postback" | "form_leads" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24">;
      valueCondition?: components['schemas']["ForwardingRuleValueConditionDto"];
      valueOverride?: components['schemas']["ForwardingRuleValueOverrideDto"];
    };
    CreateGmbLocationDto: {
      additionalCategories?: string[];
      description?: string;
      languageCode: string;
      phone?: string;
      primaryCategory: string;
      regularHours?: Record<string, unknown>;
      serviceArea?: components['schemas']["NewGmbLocationServiceAreaDto"];
      storefrontAddress?: components['schemas']["NewGmbLocationAddressDto"];
      title: string;
      validateOnly?: boolean;
      websiteUri?: string;
    };
    CreateGmbLocationResponseDto: {
      accountId: string;
      location: Record<string, unknown>;
      success: true;
      validateOnly?: true;
      voiceOfMerchantState?: components['schemas']["GoogleBusinessVoiceOfMerchantStateDto"] | null;
    };
    CreateGoogleOrgConnectionDto: {
      adminEmail?: string;
      allowedEmails?: string[];
      domain: string;
      profileId: string;
      scopes: Array<"email" | "calendar" | "files" | "contacts">;
    };
    CreateImapAccountRequestDto: {
      allowSelfSignedCertificate?: boolean;
      dryRun?: boolean;
      email: string;
      imap?: components['schemas']["ImapServerInputDto"];
      name?: string;
      password?: string;
      profileId: string;
      reconnectAccountId?: string;
      smtp?: components['schemas']["ImapServerInputDto"];
    };
    CreateImessageOptInLinkDto: {
      body: string;
      optInCode?: string;
      parameters?: Record<string, string>;
    };
    CreateInboxLabelDto: {
      accountId: string;
      name: string;
    };
    CreateInvitationDto: {
      email: string;
      role: "owner" | "admin" | "billing_admin" | "member" | "read_only";
    };
    CreateInviteTokenDto: {
      profileIds?: string[];
      readOnly?: boolean;
      role?: "admin" | "member" | "billing_admin" | "viewer";
      scope: "all" | "profiles";
    };
    CreateLeadRequestDto: {
      clickIds?: Record<string, string>;
      email?: string;
      fields?: Record<string, string>;
      formId?: string;
      formName?: string;
      leadId?: string;
      phone?: string;
      profileId: string;
      sourceUrl?: string;
      submittedAt?: string;
      utm?: Record<string, string>;
      visitorId?: string;
    };
    CreateLeadResponseDto: {
      created: boolean;
      lead: components['schemas']["MetaLeadDto"];
    };
    CreateLikeValidatePostDto: {
      content?: string;
      mediaItems?: components['schemas']["ValidatePostMediaItemDto"][];
      platforms: components['schemas']["CreateLikeValidatePostPlatformDto"][];
    };
    CreateLikeValidatePostPlatformDto: components['schemas']["GenericCreateLikeValidatePostPlatformDto"] | components['schemas']["PinterestCreateLikeValidatePostPlatformDto"];
    CreateMediaUploadLinkDto: {
      allowedMimeTypes?: string[];
      expiresInSeconds?: number;
      label?: string | null;
      maxBytes?: number;
      profileId?: string | null;
    };
    CreateMediaUploadLinkResponseDto: {
      allowedMimeTypes: string[];
      createdAt: string;
      expiresAt: string;
      id: string;
      label: string | null;
      maxBytes: number;
      profileId: string | null;
      status: "pending" | "uploaded" | "expired";
      tokenPrefix: string;
      uploadUrl: string;
    };
    CreateMessagingAdDto: {
      accountId: string;
      adAccountId: string;
      adSet?: components['schemas']["AdChainAdSetDto"];
      adSetId?: string;
      ads: components['schemas']["AdChainAdDto"][];
      campaign?: components['schemas']["AdChainCampaignDto"];
      status?: "ACTIVE" | "PAUSED";
    };
    CreateMetaCreativeTestDto: {
      accountId: string;
      adAccountId: string;
      confidenceLevel?: number;
      creatives: components['schemas']["MetaCreativeTestCellInputDto"][];
      description?: string;
      endTime: string;
      name: string;
      objective?: string;
      startTime: string;
    };
    CreateMetaCreativeTestResponseDto: {
      adAccountId: string;
      cells: components['schemas']["MetaCreativeTestCreatedCellDto"][];
      description: string | null;
      endTime: string;
      id: string;
      name: string;
      startTime: string;
      type: "SPLIT_TEST";
    };
    CreateMetaTestLeadDto: {
      accountId: string;
      customDisclaimerResponses?: components['schemas']["MetaTestLeadDisclaimerResponseDto"][];
      fieldData: components['schemas']["MetaLeadFieldDataDto"][];
    };
    CreateMetaTestLeadResponseDto: {
      testLead: components['schemas']["MetaTestLeadCreatedDto"];
    };
    CreateMicrosoftOrgConnectionDto: {
      allowedEmails?: string[];
      profileId: string;
      redirectUrl?: string;
      scopes: Array<"email" | "calendar">;
    };
    CreateOAuthAppDto: {
      clientId: string;
      clientSecret: string;
      label: string;
      platform: string;
    };
    CreatePlatformInviteDto: {
      accountId?: string;
      expiresInDays?: number;
      handoff?: boolean;
      loginMethod?: "instagram_login" | "facebook_login";
      oauthAppId?: string;
      platform?: "facebook" | "instagram" | "linkedin" | "twitter" | "threads" | "tiktok" | "youtube" | "pinterest" | "reddit" | "bluesky" | "snapchat" | "googlebusiness";
      profileId: string;
      redirectUrl?: string;
    };
    CreatePostDto: {
      content?: string;
      crosspostingEnabled?: boolean;
      exactTiming?: boolean;
      facebookSettings?: Record<string, unknown>;
      hashtags?: string[];
      internalNotes?: string | null;
      isDraft?: boolean;
      mediaIds?: string[];
      mediaItems?: components['schemas']["PostMediaItemDto"][];
      mentions?: string[];
      metadata?: Record<string, unknown>;
      platforms?: components['schemas']["CreatePostPlatformDto"][];
      publishNow?: boolean;
      queueId?: string;
      queuedFromProfile?: string;
      recycling?: components['schemas']["RecyclingConfigDto"];
      requiresApproval?: boolean;
      scheduledFor?: string;
      skipDuplicateCheck?: boolean;
      tags?: string[];
      tiktokSettings?: Record<string, unknown>;
      timezone?: string;
      title?: string;
    };
    CreatePostPlatformDto: components['schemas']["GenericCreatePostPlatformDto"] | components['schemas']["PinterestCreatePostPlatformDto"];
    CreatePostResponseDto: {
      existingPost: boolean;
      message: string;
      post: components['schemas']["CreatedPostDto"];
      targets: components['schemas']["CreatedPostTargetDto"][];
    };
    CreatePostTemplateDto: {
      accountIds?: string[];
      assetIds?: string[];
      content?: string;
      name: string;
      platformOptions?: Record<string, unknown>;
      profileId: string;
      queueId?: string | null;
      tags?: string[];
    };
    CreateProfileDto: {
      color?: string;
      contentRetention?: "standard" | "none";
      description?: string;
      name: string;
      timezone?: string;
    };
    CreateQueueDto: {
      name: string;
      profileId: string;
      slots: components['schemas']["QueueSlotDto"][];
      timezone?: string;
    };
    CreateQueueScheduleRequestDto: {
      active?: boolean;
      name: string;
      profileId: string;
      slots: components['schemas']["QueueScheduleSlotDto"][];
      timezone: string;
    };
    CreateRfPredictionDto: {
      accountId: string;
      adAccountId: string;
      budgetAmount?: number;
      endDate: string;
      frequencyCap?: number;
      placements?: Record<string, unknown>;
      reach?: number;
      startDate: string;
      targeting?: Record<string, unknown>;
    };
    CreateRssFeedDto: {
      feedUrl: string;
      includeImage?: boolean;
      maxItemsPerPoll?: number;
      name: string;
      pollIntervalMinutes?: number;
      profileId: string;
      publishMode?: "draft" | "queue" | "publish_now";
      queueId?: string | null;
      tags?: string[];
      targetAccountIds?: string[];
      template?: string;
    };
    CreateScimTokenDto: {
      label?: string;
    };
    CreateScimUserDto: {
      active?: boolean;
      displayName?: string;
      emails?: components['schemas']["ScimEmailDto"][];
      externalId?: string;
      name?: components['schemas']["ScimNameDto"];
      schemas?: string[];
      userName: string;
    };
    CreateSequenceDto: {
      accountId: string;
      description?: string;
      exitOnReply?: boolean;
      exitOnUnsubscribe?: boolean;
      name: string;
      platform: string;
      profileId: string;
      steps?: components['schemas']["SequenceStepInputDto"][];
    };
    CreateSipTrunkDto: {
      inboundEnabled?: boolean;
      name: string;
      outboundEnabled?: boolean;
      profileId?: string;
    };
    CreateSipTrunkResponseDto: {
      credentials: components['schemas']["SipTrunkCredentialsDto"];
      sipTrunk: components['schemas']["SipTrunkDto"];
    };
    CreateSmsBrandDto: {
      businessContactEmail?: string;
      city?: string;
      companyName?: string;
      country: string;
      displayName: string;
      ein?: string;
      email: string;
      entityType: "PRIVATE_PROFIT" | "PUBLIC_PROFIT" | "NON_PROFIT" | "GOVERNMENT" | "SOLE_PROPRIETOR";
      isReseller?: boolean;
      mock?: boolean;
      phone?: string;
      postalCode?: string;
      profileId: string;
      state?: string;
      stockExchange?: string;
      stockSymbol?: string;
      street?: string;
      vertical: "AGRICULTURE" | "COMMUNICATION" | "CONSTRUCTION" | "EDUCATION" | "ENERGY" | "ENTERTAINMENT" | "FINANCIAL" | "GAMBLING" | "GOVERNMENT" | "HEALTHCARE" | "HOSPITALITY" | "HUMAN_RESOURCES" | "INSURANCE" | "LEGAL" | "MANUFACTURING" | "NGO" | "POLITICAL" | "POSTAL" | "PROFESSIONAL" | "REAL_ESTATE" | "RETAIL" | "TECHNOLOGY" | "TRANSPORTATION";
      website?: string;
    };
    CreateSmsCampaignDto: {
      ageGated?: boolean;
      brandId: string;
      description: string;
      directLending?: boolean;
      embeddedLink?: boolean;
      embeddedPhone?: boolean;
      helpKeywords?: string;
      helpMessage?: string;
      messageFlow?: string;
      mock?: boolean;
      numberPool?: boolean;
      optinKeywords?: string;
      optoutKeywords?: string;
      privacyPolicyLink?: string;
      sample1?: string;
      sample2?: string;
      subUsecases?: string[];
      subscriberHelp?: boolean;
      subscriberOptin?: boolean;
      subscriberOptout?: boolean;
      termsAndConditions?: boolean;
      termsAndConditionsLink?: string;
      usecase: string;
    };
    CreateSmsOptOutResponseDto: {
      from: string;
      optedOut: boolean;
      phoneNumber: string;
      source: "api" | "inbound_stop";
    };
    CreateSmsSenderIdDto: {
      messagingProfileId: string;
      senderId: string;
      usLongCodeFallback?: string;
    };
    CreateStandaloneAdDto: {
      accountId: string;
      adAccountId: string;
      adSet?: components['schemas']["AdChainAdSetDto"];
      adSetId?: string;
      ads: components['schemas']["AdChainAdDto"][];
      campaign?: components['schemas']["AdChainCampaignDto"];
      status?: "ACTIVE" | "PAUSED";
    };
    CreateTrackingAgenticOrderDto: {
      agentName?: string;
      clickIds?: components['schemas']["TrackingAgenticOrderClickIdsDto"];
      currency: string;
      customer?: components['schemas']["TrackingAgenticOrderCustomerDto"];
      eventId?: string;
      eventTime?: number | string;
      items?: components['schemas']["TrackingAgenticOrderItemDto"][];
      orderId: string;
      profileId?: string;
      protocol: "ucp" | "acp";
      siteId?: string;
      value: number;
    };
    CreateTrackingAgenticOrderResponseDto: {
      eventId: string;
      forwarding: components['schemas']["SendEventsResponseDto"];
      orderId: string;
      protocol: "ucp" | "acp";
      received: boolean;
    };
    CreateTrackingLinkDto: {
      campaign?: components['schemas']["TrackingCampaignDto"];
      destinations: components['schemas']["TrackingDestinationDto"][];
      name: string;
      siteId: string;
    };
    CreateTrackingSiteDto: {
      profileId: string;
      url: string;
    };
    CreateTrackingTagDto: {
      adAccountId: string;
      automaticMatchingFields?: Array<"em" | "ph" | "fn" | "ln" | "ge" | "db" | "ct" | "st" | "zp" | "country" | "external_id">;
      name: string;
    };
    CreateVerificationDto: {
      brandName?: string;
      channel: "sms" | "whatsapp";
      codeLength?: number;
      from: string;
      profileId?: string;
      to: string;
      ttlMinutes?: number;
    };
    CreateVoiceCallDto: {
      from: string;
      profileId?: string;
      record?: boolean;
      to: string;
    };
    CreateWebhookDto: {
      events: Array<"post.scheduled" | "post.published" | "post.failed" | "post.partial" | "post.cancelled" | "post.recycled" | "post.platform.published" | "post.platform.failed" | "post.platform.deleted" | "post.tiktok.url_resolved" | "post.platform.action_required" | "post.platform.action_resolved" | "post.external.created" | "post.external.updated" | "post.external.deleted" | "post.approval_requested" | "post.approved" | "post.rejected" | "account.connected" | "account.health_changed" | "account.disconnected" | "account.ads.initial_sync_completed" | "message.received" | "message.sent" | "message.edited" | "message.deleted" | "message.delivered" | "message.read" | "message.failed" | "conversation.started" | "conversation.referred" | "reaction.received" | "referral.received" | "comment.received" | "review.new" | "review.updated" | "whatsapp.template.status_updated" | "whatsapp.template.category_updated" | "whatsapp.account.name_status_updated" | "whatsapp.automatic_event" | "lead.received" | "ad.status_changed" | "conversion.received" | "conversion.delivered" | "conversion.failed" | "conversion.delivery_failed" | "workflow.run.started" | "workflow.run.completed" | "workflow.run.failed" | "contact.tag_added" | "contact.tag_removed" | "contact.field_changed" | "sequence.enrolled" | "sequence.exited" | "whatsapp.account.status_updated" | "whatsapp.account.health_updated" | "api.changelog.published" | "ad_rule.triggered" | "tracking_site.ready" | "tracking_site.status_changed" | "balance.low" | "balance.empty" | "balance.charged" | "billing.publishing_blocked" | "billing.publishing_unblocked" | "account.rate_limited" | "account.recovered" | "account.restricted" | "account.permissions_changed" | "account.ads.sync_failed" | "account.ads.sync_recovered" | "account.privacy_request" | "whatsapp.account.quality_updated" | "whatsapp.account.alert_received" | "ad.created" | "ad.updated" | "ad.review.approved" | "ad.review.rejected" | "ad.delivery_issue" | "ad.video.processed" | "ad_account.status_changed" | "ad_change.staged" | "ad_change.confirmed" | "ad_change.failed" | "ad_set.created" | "ad_set.updated" | "campaign.created" | "campaign.updated" | "campaign.status_changed" | "campaign.budget.depleted" | "job.succeeded" | "job.failed" | "analytics.synced" | "post.tracking_completed" | "post.authenticity_changed" | "automation.action.applied" | "automation.action.failed" | "automation.action.unknown" | "automation.alert.opened" | "automation.alert.escalated" | "automation.alert.resolved" | "automation.check.completed" | "automation.run.completed" | "automation.run.failed" | "automation.run.exited" | "automation.run.clicked" | "mention.received" | "conversation.control_changed">;
      url: string;
    };
    CreateWebhookSettingsDto: {
      accountIds?: string[];
      customHeaders?: Record<string, string>;
      disabledResourceGroups?: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks">;
      events: Array<"post.scheduled" | "post.published" | "post.failed" | "post.partial" | "post.cancelled" | "post.recycled" | "post.platform.published" | "post.platform.failed" | "post.platform.deleted" | "post.tiktok.url_resolved" | "post.platform.action_required" | "post.platform.action_resolved" | "post.external.created" | "post.external.updated" | "post.external.deleted" | "post.approval_requested" | "post.approved" | "post.rejected" | "account.connected" | "account.health_changed" | "account.disconnected" | "account.ads.initial_sync_completed" | "message.received" | "message.sent" | "message.edited" | "message.deleted" | "message.delivered" | "message.read" | "message.failed" | "conversation.started" | "conversation.referred" | "reaction.received" | "referral.received" | "comment.received" | "review.new" | "review.updated" | "whatsapp.template.status_updated" | "whatsapp.template.category_updated" | "whatsapp.account.name_status_updated" | "whatsapp.automatic_event" | "lead.received" | "ad.status_changed" | "conversion.received" | "conversion.delivered" | "conversion.failed" | "conversion.delivery_failed" | "workflow.run.started" | "workflow.run.completed" | "workflow.run.failed" | "contact.tag_added" | "contact.tag_removed" | "contact.field_changed" | "sequence.enrolled" | "sequence.exited" | "whatsapp.account.status_updated" | "whatsapp.account.health_updated" | "api.changelog.published" | "ad_rule.triggered" | "tracking_site.ready" | "tracking_site.status_changed" | "balance.low" | "balance.empty" | "balance.charged" | "billing.publishing_blocked" | "billing.publishing_unblocked" | "account.rate_limited" | "account.recovered" | "account.restricted" | "account.permissions_changed" | "account.ads.sync_failed" | "account.ads.sync_recovered" | "account.privacy_request" | "whatsapp.account.quality_updated" | "whatsapp.account.alert_received" | "ad.created" | "ad.updated" | "ad.review.approved" | "ad.review.rejected" | "ad.delivery_issue" | "ad.video.processed" | "ad_account.status_changed" | "ad_change.staged" | "ad_change.confirmed" | "ad_change.failed" | "ad_set.created" | "ad_set.updated" | "campaign.created" | "campaign.updated" | "campaign.status_changed" | "campaign.budget.depleted" | "job.succeeded" | "job.failed" | "analytics.synced" | "post.tracking_completed" | "post.authenticity_changed" | "automation.action.applied" | "automation.action.failed" | "automation.action.unknown" | "automation.alert.opened" | "automation.alert.escalated" | "automation.alert.resolved" | "automation.check.completed" | "automation.run.completed" | "automation.run.failed" | "automation.run.exited" | "automation.run.clicked" | "mention.received" | "conversation.control_changed">;
      isActive?: boolean;
      name: string;
      payloadFormat?: "zumpo" | "zernio";
      profileIds?: string[];
      secret?: string;
      url: string;
    };
    CreateWhatsAppFlowDto: {
      accountId: string;
      asVersion?: boolean;
      categories: Array<"SIGN_UP" | "SIGN_IN" | "APPOINTMENT_BOOKING" | "LEAD_GENERATION" | "CONTACT_US" | "CUSTOMER_SUPPORT" | "SURVEY" | "OTHER">;
      cloneFlowId?: string;
      endpointUri?: string;
      name: string;
    };
    CreateWhatsAppGroupDto: {
      accountId: string;
      description?: string;
      joinApprovalMode?: "approval_required" | "auto_approve";
      subject: string;
    };
    CreateWhatsAppNumberKycLinkDto: {
      areaCode?: string;
      branding?: components['schemas']["WhatsAppKycBrandingDto"];
      country: string;
      profileId: string;
      redirect_url?: string;
    };
    CreateWhatsAppNumberKycLinkResponseDto: {
      expiresAt: string;
      token: string;
      url: string;
    };
    CreateWhatsAppSandboxSessionRequestDto: {
      phone: string;
    };
    CreateWhatsAppSandboxSessionResponseDto: {
      sandboxNumber: string;
      session: components['schemas']["WhatsAppSandboxSessionDto"];
    };
    CreateWorkflowDto: {
      accountId: string;
      description?: string;
      edges?: components['schemas']["WorkflowEdgeDto"][];
      entryNodeId?: string;
      name: string;
      nodes?: components['schemas']["WorkflowNodeDto"][];
      platform?: string;
      profileId: string;
    };
    CreateWorkspaceApiKeyDto: {
      disabledResourceGroups?: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks" | "commerce" | "creator_campaigns" | "money" | "calendar" | "files">;
      expiresIn?: number;
      name: string;
      permission?: "read-write" | "read";
    };
    CreateWorkspaceApiKeyResponseDto: {
      apiKey: components['schemas']["ZernioApiKeyProjectionDto"];
    };
    CreateYoutubePlaylistDto: {
      description?: string;
      privacy?: "private" | "public" | "unlisted";
      title: string;
    };
    CreatedAdLeadFormDto: {
      id: string;
      name: string;
    };
    CreatedApiKeyDto: {
      apiKey: components['schemas']["ZernioApiKeyProjectionDto"];
      canCreateProfiles: boolean;
      createdAt: string;
      disabledResourceGroups: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks" | "commerce" | "creator_campaigns" | "money" | "calendar" | "files">;
      expiresAt: string | null;
      id: string;
      key: string;
      last4: string;
      message: string;
      name: string | null;
      permission: "read-write" | "read";
      prefix: string;
      profileIds: string[];
      readOnly: boolean;
      scope: "full" | "profiles";
    };
    CreatedPostDto: {
      _id: string;
      approvalNote: string | null;
      approvalReviewedAt: string | null;
      approvalStatus: "pending_approval" | "approved" | "rejected" | null;
      content: string | null;
      contentNotRetained?: boolean;
      createdAt: string;
      exactTiming: boolean;
      hashtags?: string[];
      id: string;
      internalNotes: string | null;
      mediaItems?: components['schemas']["PostResponseMediaItemDto"][];
      mentions?: string[];
      metadata?: Record<string, unknown>;
      platforms?: components['schemas']["PostResponsePlatformDto"][];
      profileId: string;
      queueId: string | null;
      queueSlot: components['schemas']["PostQueueSlotDto"] | null;
      queuedFromProfile?: string;
      recycledFromPostId?: string;
      recycling?: components['schemas']["RecyclingStateDto"];
      scheduleAdjusted: boolean;
      scheduleKind: "absolute" | "recurring" | null;
      scheduledFor: string | null;
      status: "draft" | "pending_approval" | "scheduled" | "queued" | "publishing" | "published" | "partial" | "failed" | "cancelled";
      tags?: string[];
      timezone: string;
      title?: string;
      updatedAt: string;
      visibility?: "public" | "private" | "unlisted";
    };
    CreatedPostTargetDto: {
      accountId: string;
      id: string;
      platform: string;
      scheduledFor: string | null;
      status: "scheduled" | "queued" | "publishing" | "published" | "failed" | "held" | "cancelled";
    };
    CreatorCampaignAdLaunchItemDto: {
      adAccountId: string | null;
      adId: string | null;
      campaignId: string;
      error: string | null;
      id: string;
      identity: "brand" | "creator";
      participantId: string;
      placementKey: string;
      platform: "instagram" | "facebook" | "threads" | "tiktok";
      platformAdGroupId: string | null;
      platformAdId: string | null;
      platformPostId: string;
      status: "launching" | "launched" | "failed" | "unknown";
      submissionId: string;
      updatedAt: string;
    };
    CreatorCampaignAdLaunchListDto: {
      items: components['schemas']["CreatorCampaignAdLaunchItemDto"][];
      nextCursor: string | null;
    };
    CreatorCampaignAdResultFiguresDto: {
      clicks: number;
      cpaCents: number | null;
      ctr: number | null;
      impressions: number;
      purchaseValueCents: number;
      purchases: number;
      roas: number | null;
      spendCents: number;
    };
    CreatorCampaignAdResultsDto: {
      capabilities: components['schemas']["CampaignAdCapabilitiesDto"];
      creators: components['schemas']["CampaignAdCreatorDto"][];
      currency: string;
      submissions: components['schemas']["CampaignAdSubmissionDto"][];
      totals: components['schemas']["CreatorCampaignAdTotalsDto"];
    };
    CreatorCampaignAdTotalsDto: {
      ads: number;
      clicks: number;
      cpaCents: number | null;
      ctr: number | null;
      impressions: number;
      posts: number;
      purchaseValueCents: number;
      purchases: number;
      roas: number | null;
      spendCents: number;
    };
    CreatorCampaignDto: {
      activatedAt: string | null;
      brandName: string;
      branding: Record<string, unknown> | null;
      budgetExhaustedAt: string | null;
      caps: components['schemas']["CampaignCapsDto"];
      closedAt: string | null;
      consumedCents: number;
      contentRules: string | null;
      createdAt: string;
      creatorPortalUrl: string | null;
      creatorReturnOrigins: string[];
      currency: string;
      draftCounts: components['schemas']["CampaignDraftCountsDto"];
      economics: {
        budgetCents: number;
        engagementTypes?: Array<"likes" | "comments" | "shares" | "saves">;
        maxPayoutPerClipCents?: number;
        metric?: "views" | "engagements";
        minViewsToEarn: number;
        organicViewsOnly?: boolean;
        ratePer1kCents: number;
        type: "cpm";
      } | {
        budgetCents: number;
        maxPostsPerParticipant?: number;
        perApprovedPostCents: number;
        type: "per_post";
      } | {
        budgetCents: number;
        minViewsToQualify: number;
        organicViewsOnly?: boolean;
        type: "pool";
      };
      endsAt: string | null;
      hasOpenInvite: boolean;
      holdDays: number;
      hostedJoinPage: boolean;
      id: string;
      joinApproval: "auto" | "manual";
      kind: string;
      maxPostAgeMinutes: number | null;
      name: string;
      participantCount: number;
      payableCents: number;
      payableScannedAt: string | null;
      pendingParticipantCount: number;
      platforms: string[];
      profileId: string;
      requireDraftApproval: boolean;
      sampleContentDueDays: number;
      sampleCounts: components['schemas']["CampaignSampleCountsDto"];
      sampleProducts: components['schemas']["CampaignSampleProductDto"][];
      settlement: "none" | "external";
      startsAt: string | null;
      status: "draft" | "active" | "paused" | "closed";
      storeAccountId: string | null;
      submissionCounts: components['schemas']["CampaignSubmissionCountsDto"];
      trackingDays: number;
      type: "cpm" | "per_post" | "pool";
      updatedAt: string;
      userId: string;
    };
    CreatorCampaignReferralCodeDto: {
      creatorId: string;
      displayName: string;
      participantId: string;
      referralCode: string | null;
      status: "invited" | "pending" | "active" | "suspended" | "removed" | "denied";
      trackingUrl: string | null;
    };
    CreatorCampaignReferralCodeListDto: {
      data: components['schemas']["CreatorCampaignReferralCodeDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    CreatorCampaignSubmissionAdItemDto: {
      adAccountId: string | null;
      adId: string | null;
      adStatus: string | null;
      campaignId: string;
      identity: "brand" | "creator";
      launchId: string;
      launchStatus: "launching" | "launched" | "failed" | "unknown";
      launchedAt: string;
      metrics: components['schemas']["CreatorCampaignSubmissionAdMetricsDto"] | null;
      participantId: string;
      platform: "instagram" | "facebook" | "threads" | "tiktok";
      platformAdId: string;
      postUrl: string | null;
      submissionId: string;
    };
    CreatorCampaignSubmissionAdListDto: {
      items: components['schemas']["CreatorCampaignSubmissionAdItemDto"][];
      nextCursor: string | null;
    };
    CreatorCampaignSubmissionAdMetricsDto: {
      clicks: number;
      impressions: number;
      purchaseValue: number;
      purchases: number;
      spend: number;
    };
    CreatorNameDto: {
      displayName: string;
      id: string;
    };
    CreatorPersonDto: {
      avatarUrl: string | null;
      displayName: string;
      email: string | null;
      id: string;
    };
    CreatorPortalAccountDto: {
      avatarUrl: string | null;
      counts: boolean;
      displayName: string | null;
      id: string;
      platform: string;
      username: string;
    };
    CreatorPortalCampaignDto: {
      brandName: string;
      contentRules: string | null;
      creatorPortalUrl: string | null;
      currency: string;
      economics: Record<string, unknown>;
      endsAt: string | null;
      holdDays: number;
      hostedJoinPage: boolean;
      id: string;
      joinApproval: "auto" | "manual";
      logoUrl: string | null;
      maxAccountsPerParticipant: number | null;
      maxPostAgeMinutes: number | null;
      name: string;
      platforms: string[];
      requireDraftApproval: boolean;
      sampleContentDueDays: number;
      sampleProducts: components['schemas']["CampaignSampleProductDto"][];
      startedAt: string;
      startsAt: string | null;
      status: "draft" | "active" | "paused" | "closed";
      theme: Record<string, unknown> | null;
      trackingDays: number;
    };
    CreatorPortalDraftDto: {
      caption: string;
      chainId: string;
      comments: components['schemas']["CampaignDraftCommentDto"][];
      id: string;
      mediaType: "video" | "image";
      mediaUrl: string;
      reviewNote: string | null;
      reviewedAt: string | null;
      revisionOf: string | null;
      status: "submitted" | "approved" | "revision_requested" | "rejected";
      submissionId: string | null;
      submittedAt: string;
      version: number;
    };
    CreatorPortalEarningsDto: {
      accruingCents: number;
      nextReleaseAt: string | null;
      owedCents: number;
      paidCents: number;
      payableCents: number;
      payingCents: number;
    };
    CreatorPortalEntryDto: {
      amountCents: number;
      createdAt: string;
      fromBucket: string | null;
      holdUntil: string | null;
      id: string;
      kind: string;
      toBucket: string | null;
    };
    CreatorPortalInviteDto: {
      campaign: components['schemas']["CreatorPortalCampaignDto"];
      kind: "invite";
    };
    CreatorPortalParticipantDto: {
      accounts: components['schemas']["CreatorPortalAccountDto"][];
      campaign: components['schemas']["CreatorPortalCampaignDto"];
      drafts: components['schemas']["CreatorPortalDraftDto"][];
      earnings: components['schemas']["CreatorPortalEarningsDto"];
      kind: "participant";
      participant: components['schemas']["CreatorPortalPersonDto"];
      payouts: components['schemas']["CreatorPortalPayoutSetupDto"];
      referral: Record<string, unknown> | null;
      retainer: Record<string, unknown> | null;
      samples: components['schemas']["CreatorPortalSampleDto"][];
      submissions: components['schemas']["CreatorPortalSubmissionDto"][];
    };
    CreatorPortalPayoutSetupDto: {
      country: string | null;
      mode: "none" | "external";
      status: "not_applicable";
      suggestedCountry: string | null;
      transfers: Record<string, unknown>[];
    };
    CreatorPortalPersonDto: {
      displayName: string;
      joinedAt: string | null;
      status: "invited" | "pending" | "active" | "suspended" | "removed" | "denied";
    };
    CreatorPortalSampleDto: {
      contentDueAt: string | null;
      declineReason: string | null;
      discountCode: string | null;
      id: string;
      note: string | null;
      productId: string;
      productTitle: string;
      requestedAt: string;
      shippingAddress?: {
        city: string;
        country: string;
        line1: string;
        line2?: string;
        name: string;
        phone?: string;
        postalCode: string;
        region?: string;
      };
      status: "pending" | "approved" | "shipped" | "declined";
      trackingUrl: string | null;
      variantTitle: string | null;
    };
    CreatorPortalSubmissionDto: {
      draftId: string | null;
      earnedCents: number;
      engagements: number | null;
      flags: string[];
      hasSparkCode: boolean;
      id: string;
      platform: string;
      postId: string;
      publishedAt: string | null;
      rejectReason: string | null;
      status: "received" | "tracking" | "pending_review" | "approved" | "rejected" | "expired" | "withdrawn";
      submittedAt: string;
      trackingEndsAt: string | null;
      url: string | null;
      views: number;
      viewsFromAds: number | null;
    };
    CreatorRefDto: {
      avatarUrl: string | null;
      displayName: string;
      id: string;
    };
    CreatorSparkCodeDto: {
      hasSparkCode: boolean;
      id: string;
    };
    CredentialVerificationDto: {
      authType: "api_key" | "oauth" | "session";
      scope: string | null;
      userId?: string;
      valid: true;
    };
    CriteoAdsCredentialsRequestDto: {
      criteoPartnerId: string;
      name?: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    CriteoAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      criteoPartnerId: string;
      redirectUrl?: string;
    };
    CrmActivityDto: {
      body: string;
      channel: "whatsapp" | "sms" | "email" | "call" | "meeting" | "instagram" | "messenger" | "telegram" | "other";
      contactId: string;
      direction: "inbound" | "outbound" | null;
      id: string;
      objectType: "note" | "communication" | "task";
      occurredAt: string;
      subject: string | null;
      url: string;
    };
    CrmActivityResponseDto: {
      activity: components['schemas']["CrmActivityDto"];
    };
    CrmConnectUrlResponseDto: {
      authUrl: string;
      state: string;
    };
    CrmContactDto: {
      company: string | null;
      createdAt: string | null;
      email: string | null;
      firstName: string | null;
      id: string;
      lastName: string | null;
      objectType: "contact" | "lead";
      ownerId: string | null;
      phone: string | null;
      properties: Record<string, unknown>;
      raw?: Record<string, unknown>;
      updatedAt: string | null;
      url: string;
    };
    CrmContactResponseDto: {
      contact: components['schemas']["CrmContactDto"];
    };
    CrmContactsResponseDto: {
      contacts: components['schemas']["CrmContactDto"][];
      nextCursor: string | null;
    };
    CrmDealDto: {
      amount: number | null;
      closeDate: string | null;
      contactIds: string[];
      createdAt: string | null;
      currency: string | null;
      id: string;
      name: string | null;
      objectType: "deal" | "opportunity";
      ownerId: string | null;
      properties: Record<string, unknown>;
      raw?: Record<string, unknown>;
      stage: string | null;
      updatedAt: string | null;
      url: string;
    };
    CrmDealResponseDto: {
      deal: components['schemas']["CrmDealDto"];
    };
    CrmDealsResponseDto: {
      deals: components['schemas']["CrmDealDto"][];
      nextCursor: string | null;
    };
    CrmDirectConnectResponseDto: {
      account: components['schemas']["CrmDirectConnectedAccountDto"];
    };
    CrmDirectConnectedAccountDto: {
      displayName: string;
      id: string;
      platform: "pipedrive" | "zohocrm" | "kommo" | "bitrix24";
      platformAccountId: string;
      profileId: string;
      status: "active";
      username: string | null;
    };
    CrmOwnerDto: {
      active: boolean;
      email: string | null;
      firstName: string | null;
      id: string;
      lastName: string | null;
      name: string | null;
      raw?: Record<string, unknown>;
    };
    CrmOwnersResponseDto: {
      nextCursor: string | null;
      owners: components['schemas']["CrmOwnerDto"][];
    };
    CrmSettingsDto: {
      _id: string;
      availableFlags: string[];
      contactDefaults?: Record<string, string>;
      createAs?: "lead" | "contact";
      dealCurrency?: string | null;
      flags: Record<string, boolean>;
      platform: "hubspot" | "salesforce" | "gohighlevel" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24";
      providerAccountId: string;
      qualifiedLeads?: components['schemas']["HubSpotQualifiedLeadsDto"] | null;
    };
    CrmSettingsResponseDto: {
      account: components['schemas']["CrmSettingsDto"];
    };
    CrmSyncStatusDto: {
      accountId: string;
      lastContactSyncAt: string | null;
      lastDealSyncAt: string | null;
      lastError: string | null;
      lastLeadSyncAt: string | null;
      lastMessageSyncAt: string | null;
      lastRunAt: string | null;
      linkedContactsCount: number;
      platform: "hubspot" | "salesforce" | "gohighlevel" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24";
      syncedContactsCount: number;
      syncedDealsCount: number;
      syncedLeadsCount: number;
      syncedMessagesCount: number;
    };
    CrmSyncStatusResponseDto: {
      syncStatus: components['schemas']["CrmSyncStatusDto"];
    };
    CustomConversionDto: {
      customEventType: string | null;
      id: string;
      isArchived: boolean;
      name: string | null;
      pixelId: string | null;
      rule: Record<string, unknown> | null;
    };
    CustomConversionResultDto: {
      adAccountId: string;
      customConversion: components['schemas']["CustomConversionDto"];
      customConversionId: string;
      reused: boolean;
    };
    CustomConversionsPagingDto: {
      after: string | null;
    };
    CustomDomainDto: {
      activatedAt: string | null;
      connectEnabled: boolean;
      createdAt: string;
      hostname: string;
      id: string;
      ownershipVerified: boolean;
      records: components['schemas']["CustomDomainRecordDto"][];
      status: "pending" | "active" | "failed";
      zone: string;
    };
    CustomDomainListDto: {
      customDomains: components['schemas']["CustomDomainDto"][];
    };
    CustomDomainRecordDto: {
      host: string;
      name: string;
      type: "CNAME" | "TXT";
      value: string;
    };
    CustomDomainResponseDto: {
      customDomain: components['schemas']["CustomDomainDto"];
    };
    CustomEndpointCredentialsRequestDto: {
      headers?: Record<string, string>;
      name?: string;
      profileId: string;
      redirect_url?: string;
      signingSecret?: string;
      state?: string;
      url: string;
    };
    CustomEndpointCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      endpointId: string;
      redirectUrl?: string;
      signingSecret: string;
    };
    CustomEndpointTestResponseDto: {
      delivered: boolean;
      error?: string;
      statusCode: number | null;
    };
    CustomFieldDeleteResponseDto: {
      message: string;
    };
    CustomFieldDto: {
      createdAt: string;
      id: string;
      name: string;
      options: string[] | null;
      profileId: string;
      slug: string;
      type: "text" | "number" | "date" | "boolean" | "select";
      updatedAt: string;
    };
    CustomFieldListDto: {
      data: components['schemas']["CustomFieldDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    DailyMetricsDayDto: {
      date: string;
      metrics: components['schemas']["DailyMetricsTotalsDto"];
      platforms: Record<string, number>;
      postCount: number;
    };
    DailyMetricsPlatformBreakdownDto: {
      clicks?: number;
      comments?: number;
      impressions?: number;
      likes?: number;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "googlebusiness" | "snapchat" | "mastodon";
      postCount: number;
      reach?: number;
      saves?: number;
      shares?: number;
      views?: number;
    };
    DailyMetricsResponseDto: {
      dailyData: components['schemas']["DailyMetricsDayDto"][];
      platformBreakdown: components['schemas']["DailyMetricsPlatformBreakdownDto"][];
    };
    DailyMetricsTotalsDto: {
      clicks?: number;
      comments?: number;
      impressions?: number;
      likes?: number;
      reach?: number;
      saves?: number;
      shares?: number;
      views?: number;
    };
    DashboardAccountFollowersDto: {
      accountId: string;
      current: number;
      gained: number;
      platform: string;
    };
    DashboardDayDto: {
      date: string;
      engagement: number;
      followersGained: number;
      impressions: number;
      reach: number;
      views: number;
    };
    DashboardFollowersDto: {
      byAccount: components['schemas']["DashboardAccountFollowersDto"][];
      current: number;
      gained: number;
    };
    DashboardPostDto: {
      metrics: components['schemas']["StoredMetricTotalsDto"];
      platform: string;
      postId: string;
      publishedAt: string;
    };
    DashboardRangeDto: {
      fromDate: string;
      toDate: string;
    };
    DeactivateTeamDto: {
      code: string;
      teamName: string;
    };
    DeclareEmailSendAsRequestDto: {
      accountId: string;
      email: string;
      name?: string;
    };
    DeleteAccountResultDto: {
      message: string;
    };
    DeleteAdAudienceDto: {
      accountId: string;
      platform?: string;
    };
    DeleteAdAudienceResponseDto: {
      message: string;
    };
    DeleteAdCampaignDto: {
      accountId?: string;
      platform: "facebook" | "instagram" | "google";
    };
    DeleteAdCampaignResponseDto: {
      adCount: number;
      deleted: boolean;
    };
    DeleteAdCreativeResponseDto: {
      creativeId: string;
      deleted: boolean;
      message: string;
    };
    DeleteAdResponseDto: {
      adId: string;
      deleted: boolean;
      message: string;
      updatedDocuments: number;
    };
    DeleteAdSetResponseDto: {
      adCount: number;
      deleted: boolean;
    };
    DeleteAdValueRuleSetResponseDto: {
      message: string;
      valueRuleSetId: string;
    };
    DeleteAdVideoResponseDto: {
      adAccountId: string;
      success: boolean;
      videoId: string;
    };
    DeleteApiKeyResponseDto: {
      message: string;
    };
    DeleteContentAssetResponseDto: {
      deleted: true;
      id: string;
    };
    DeleteForwardingRuleResponseDto: {
      deleted: boolean;
    };
    DeleteInboxConversationDataDto: {
      accountId: string;
      deletedMessages: number;
      id: string;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
    };
    DeleteInboxConversationResponseDto: {
      data: components['schemas']["DeleteInboxConversationDataDto"];
      success: boolean;
    };
    DeleteLeadResponseDto: {
      deleted: components['schemas']["DeletedLeadDto"];
      metaDeletion: "deleted" | "not_found" | "kept" | "failed";
      metaError?: string;
      status: string;
    };
    DeleteOAuthAppResponseDto: {
      disconnectedAccounts: number;
    };
    DeletePaymentMethodResponseDto: {
      data: components['schemas']["PaymentMethodDto"][];
      deletedId: string;
    };
    DeletePostRecyclingResponseDto: {
      enabled: boolean;
      postId: string;
    };
    DeletePostTemplateResponseDto: {
      deleted: true;
      id: string;
    };
    DeleteProfileQueuesResponseDto: {
      deletedCount: number;
      profileId: string;
    };
    DeleteRssFeedResponseDto: {
      deleted: true;
      feedId: string;
    };
    DeleteSipTrunkResponseDto: {
      deleted: boolean;
      id: string;
    };
    DeleteSmsOptOutResponseDto: {
      from: string;
      optedOut: boolean;
      phoneNumber: string;
    };
    DeleteWhatsAppSandboxSessionResponseDto: {
      success: true;
    };
    DeleteWhatsAppUsernameDto: {
      accountId: string;
    };
    DeleteWhatsAppUsernameResponseDto: {
      success: true;
    };
    DeletedLeadDto: {
      id: string;
      leadgenId: string;
    };
    DenyCliDeviceAuthResultDto: {
      status: "denied";
    };
    DetachNumberFromSipTrunkResponseDto: {
      detached: boolean;
      detachedFromSipTrunkId: string | null;
      phoneNumberId: string;
    };
    DirectMediaUploadResponseDto: {
      contentType: string;
      filename: string;
      size: number;
      url: string;
    };
    DisableTwoFactorDto: {
      code?: string;
      password: string;
      recoveryCode?: string;
    };
    DisconnectMetaAdsBindingDto: {
      disconnected: true;
    };
    DiscordChannelDto: {
      id: string;
      name: string;
      type: 0 | 5 | 15;
    };
    DiscordChannelsResponseDto: {
      channels: components['schemas']["DiscordChannelDto"][];
    };
    DiscordDirectMessageAccountDto: {
      displayName?: string;
      id: string;
      username?: string;
    };
    DiscordDirectMessageAttachmentDto: {
      filename?: string;
      mimeType?: string;
      size?: number;
      type: "image" | "video" | "gif" | "document";
      url: string;
    };
    DiscordDirectMessageRecipientDto: {
      platform: "discord";
      userId: string;
    };
    DiscordDirectMessageRequestDto: {
      accountId: string;
      attachments?: components['schemas']["DiscordDirectMessageAttachmentDto"][];
      content?: string;
      embeds?: Record<string, unknown>[];
      tts?: boolean;
      userId: string;
    };
    DiscordDirectMessageResponseDto: {
      account: components['schemas']["DiscordDirectMessageAccountDto"];
      channelId: string;
      messageId: string;
      recipient: components['schemas']["DiscordDirectMessageRecipientDto"];
      timestamp: string;
      url: string;
    };
    DiscordGuildMemberDto: {
      joined_at: string;
      nick: string | null;
      premium_since: string | null;
      roles: string[];
      user: components['schemas']["DiscordGuildMemberUserDto"];
    };
    DiscordGuildMemberPaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    DiscordGuildMemberResponseDto: {
      data: components['schemas']["DiscordGuildMemberDto"];
    };
    DiscordGuildMemberSearchResponseDto: {
      data: components['schemas']["DiscordGuildMemberDto"][];
    };
    DiscordGuildMemberUserDto: {
      avatar: string | null;
      discriminator: string;
      global_name: string | null;
      id: string;
      username: string;
    };
    DiscordGuildMembersResponseDto: {
      data: components['schemas']["DiscordGuildMemberDto"][];
      pagination: components['schemas']["DiscordGuildMemberPaginationDto"];
    };
    DiscordGuildRoleCreateRequestDto: {
      color?: number;
      hoist?: boolean;
      mentionable?: boolean;
      name: string;
      permissions?: string;
    };
    DiscordGuildRoleDeleteResponseDto: {
      success: true;
    };
    DiscordGuildRoleDto: {
      color: number;
      hoist: boolean;
      id: string;
      managed: boolean;
      mentionable: boolean;
      name: string;
      permissions: string;
      position: number;
    };
    DiscordGuildRoleEditRequestDto: {
      color?: number;
      hoist?: boolean;
      mentionable?: boolean;
      name?: string;
      permissions?: string;
    };
    DiscordGuildRoleResponseDto: {
      data: components['schemas']["DiscordGuildRoleDto"];
    };
    DiscordGuildRolesResponseDto: {
      data: components['schemas']["DiscordGuildRoleDto"][];
    };
    DiscordMemberRoleAssignedResponseDto: {
      guildId: string;
      operation: "role_assigned";
      roleId: string;
      success: true;
      userId: string;
    };
    DiscordMemberRoleRemovedResponseDto: {
      guildId: string;
      operation: "role_removed";
      roleId: string;
      success: true;
      userId: string;
    };
    DiscordMessageDeleteResponseDto: {
      success: true;
    };
    DiscordMessageResourceDto: {
      attachments: Record<string, unknown>[];
      author: Record<string, unknown>;
      channel_id: string;
      content: string;
      embeds: Record<string, unknown>[];
      id: string;
      timestamp: string;
    };
    DiscordMessageResponseDto: {
      data: components['schemas']["DiscordMessageResourceDto"];
    };
    DiscordPinResultDto: {
      channelId: string;
      messageId: string;
      operation: "message_pinned";
      success: true;
    };
    DiscordPinnedMessagesResponseDto: {
      data: components['schemas']["DiscordMessageResourceDto"][];
    };
    DiscordScheduledEventCreateRequestDto: {
      accountId: string;
      description?: string;
      entity: components['schemas']["DiscordScheduledEventExternalEntityDto"] | components['schemas']["DiscordScheduledEventVoiceEntityDto"] | components['schemas']["DiscordScheduledEventStageEntityDto"];
      imageDataUri?: string;
      name: string;
      startsAt: string;
    };
    DiscordScheduledEventDeleteResponseDto: {
      deleted: string;
      success: true;
    };
    DiscordScheduledEventDto: {
      channel_id: string | null;
      creator_id?: string | null;
      description?: string | null;
      entity_id: string | null;
      entity_metadata: components['schemas']["DiscordScheduledEventEntityMetadataDto"] | null;
      entity_type: 1 | 2 | 3;
      guild_id: string;
      id: string;
      image?: string | null;
      name: string;
      privacy_level: 2;
      scheduled_end_time: string | null;
      scheduled_start_time: string;
      status: 1 | 2 | 3 | 4;
      user_count?: number;
    };
    DiscordScheduledEventEntityMetadataDto: {
      location: string;
    };
    DiscordScheduledEventExternalEntityDto: {
      endsAt: string;
      location: string;
      type: "external";
    };
    DiscordScheduledEventResponseDto: {
      data: components['schemas']["DiscordScheduledEventDto"];
    };
    DiscordScheduledEventStageEntityDto: {
      channelId: string;
      endsAt?: string;
      type: "stage";
    };
    DiscordScheduledEventUpdateRequestDto: {
      accountId: string;
      description?: string;
      endsAt?: string;
      imageDataUri?: string;
      location?: string;
      name?: string;
      startsAt?: string;
      status?: "scheduled" | "active" | "completed" | "cancelled";
    };
    DiscordScheduledEventVoiceEntityDto: {
      channelId: string;
      endsAt?: string;
      type: "voice";
    };
    DiscordScheduledEventsResponseDto: {
      data: components['schemas']["DiscordScheduledEventDto"][];
    };
    DiscordSettingsAccountDto: {
      _id: string;
      channelId: string;
      channelName: string;
      channelType: "0" | "5" | "15";
      displayName: string;
      guildId: string;
      platform: "discord";
      profilePicture?: string;
      username: string;
      webhookAvatarUrl: string | null;
      webhookUsername: string | null;
    };
    DiscordSettingsResponseDto: {
      account: components['schemas']["DiscordSettingsAccountDto"];
    };
    DiscordThreadCreateRequestDto: {
      autoArchiveDuration?: 60 | 1440 | 4320 | 10080;
      messageId?: string;
      name: string;
    };
    DiscordThreadResourceDto: {
      id: string;
      name: string;
    };
    DiscordThreadResponseDto: {
      data: components['schemas']["DiscordThreadResourceDto"];
    };
    DiscordUnpinResultDto: {
      channelId: string;
      messageId: string;
      operation: "message_unpinned";
      success: true;
    };
    DiscoverImapRequestDto: {
      email: string;
    };
    DryRunValidationIssueDto: {
      code: string;
      field: string | null;
      message: string;
    };
    DryRunValidationResultDto: {
      adAccountId: string;
      dryRun: boolean;
      errors: components['schemas']["DryRunValidationIssueDto"][];
      normalizedPreview: Record<string, unknown> | null;
      platform: string | null;
      resourceType: "campaign" | "ad" | "creative" | "boost" | "messaging_ad";
      valid: boolean;
      warnings: components['schemas']["DryRunValidationIssueDto"][];
    };
    DuplicateAdCampaignDto: {
      deepCopy?: boolean;
      platform: "facebook" | "instagram";
      renamePrefix?: string;
      renameStrategy?: "DEEP_RENAME" | "ONLY_TOP_LEVEL_RENAME" | "NO_RENAME";
      renameSuffix?: string;
      statusOption?: "ACTIVE" | "PAUSED" | "INHERITED_FROM_SOURCE";
      syncAfter?: boolean;
    };
    DuplicateAdCampaignResponseDto: {
      copiedCampaignId: string;
      discovery: "triggered" | "skipped" | "failed";
    };
    DuplicateAdDto: {
      adSetId?: string;
      platform?: "facebook" | "instagram";
      renamePrefix?: string;
      renameStrategy?: "DEEP_RENAME" | "ONLY_TOP_LEVEL_RENAME" | "NO_RENAME";
      renameSuffix?: string;
      statusOption?: "ACTIVE" | "PAUSED" | "INHERITED_FROM_SOURCE";
      syncAfter?: boolean;
    };
    DuplicateAdResponseDto: {
      copiedAdId: string;
      discovery: "triggered" | "skipped" | "failed";
    };
    DuplicateAdSetDto: {
      campaignId?: string;
      deepCopy?: boolean;
      endTime?: string;
      platform: "facebook" | "instagram";
      renamePrefix?: string;
      renameStrategy?: "DEEP_RENAME" | "ONLY_TOP_LEVEL_RENAME" | "NO_RENAME";
      renameSuffix?: string;
      startTime?: string;
      statusOption?: "ACTIVE" | "PAUSED" | "INHERITED_FROM_SOURCE";
      syncAfter?: boolean;
    };
    DuplicateAdSetResponseDto: {
      copiedAdSetId: string;
      discovery: "triggered" | "skipped" | "failed";
    };
    EditPostDto: {
      content: string;
      platform: "twitter" | "discord" | "facebook" | "reddit" | "mastodon" | "google_business";
    };
    EditPostResponseDto: {
      id: string;
      message: string;
      success: true;
      url: string;
    };
    EmailAddressDto: {
      email: string;
      name?: string | null;
    };
    EmailAttachmentDto: {
      contentId: string | null;
      contentType: string;
      filename: string;
      id: string;
      isInline: boolean;
      size: number;
    };
    EmailAttachmentInputDto: {
      base64?: string;
      contentId?: string;
      contentType: string;
      filename: string;
      url?: string;
    };
    EmailConnectUrlDto: {
      authUrl: string;
      expiresAt: string;
    };
    EmailCursorPaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    EmailDeletedResponseDto: {
      data: components['schemas']["EmailDeletedResultDto"];
    };
    EmailDeletedResultDto: {
      deleted: boolean;
      id: string;
    };
    EmailDraftDto: {
      accountId: string;
      attachments?: components['schemas']["EmailAttachmentDto"][];
      bcc: components['schemas']["EmailAddressDto"][];
      cc: components['schemas']["EmailAddressDto"][];
      date: string;
      draftId?: string | null;
      folders: string[];
      forwardOf: string | null;
      forwardedFrom?: string | null;
      from: components['schemas']["EmailAddressDto"] | null;
      headers?: Record<string, string>;
      html: string | null;
      id: string;
      inReplyTo: string | null;
      kind: "new" | "reply" | "forward";
      labels: string[];
      messageId: string;
      metadata?: Record<string, string>;
      object: "draft";
      provider: "google" | "microsoft" | "imap";
      raw?: string;
      replyTo: components['schemas']["EmailAddressDto"][];
      sender: components['schemas']["EmailAddressDto"] | null;
      snippet: string;
      starred: boolean;
      subject: string;
      text: string | null;
      threadId: string;
      to: components['schemas']["EmailAddressDto"][];
      trackingId: string | null;
      unread: boolean;
      version: string;
    };
    EmailDraftListResponseDto: {
      data: components['schemas']["EmailDraftDto"][];
      meta: components['schemas']["EmailListMetaDto"];
      pagination: components['schemas']["EmailCursorPaginationDto"];
    };
    EmailDraftResponseDto: {
      data: components['schemas']["EmailDraftDto"];
    };
    EmailFolderDto: {
      accountId: string;
      id: string;
      name: string;
      provider: "google" | "microsoft" | "imap";
      totalCount?: number;
      unreadCount?: number;
      wellKnown?: "inbox" | "sent" | "drafts" | "trash" | "spam" | "archive";
    };
    EmailFolderListResponseDto: {
      data: components['schemas']["EmailFolderDto"][];
    };
    EmailLabelColorDto: {
      backgroundColor: string;
      textColor: string;
    };
    EmailLabelDto: {
      accountId: string;
      color?: components['schemas']["EmailLabelColorDto"];
      id: string;
      name: string;
      provider: "google" | "microsoft" | "imap";
      type: "system" | "user";
    };
    EmailLabelListResponseDto: {
      data: components['schemas']["EmailLabelDto"][];
    };
    EmailLabelResponseDto: {
      data: components['schemas']["EmailLabelDto"];
    };
    EmailListMetaDto: {
      filteredClientSide: string[];
    };
    EmailMessageDto: {
      accountId: string;
      attachments?: components['schemas']["EmailAttachmentDto"][];
      bcc: components['schemas']["EmailAddressDto"][];
      cc: components['schemas']["EmailAddressDto"][];
      date: string;
      draftId?: string | null;
      folders: string[];
      forwardedFrom?: string | null;
      from: components['schemas']["EmailAddressDto"] | null;
      headers?: Record<string, string>;
      html: string | null;
      id: string;
      labels: string[];
      metadata?: Record<string, string>;
      provider: "google" | "microsoft" | "imap";
      raw?: string;
      replyTo: components['schemas']["EmailAddressDto"][];
      sender: components['schemas']["EmailAddressDto"] | null;
      snippet: string;
      starred: boolean;
      subject: string;
      text: string | null;
      threadId: string;
      to: components['schemas']["EmailAddressDto"][];
      trackingId: string | null;
      unread: boolean;
    };
    EmailMessageListResponseDto: {
      data: components['schemas']["EmailMessageDto"][];
      meta: components['schemas']["EmailListMetaDto"];
      pagination: components['schemas']["EmailCursorPaginationDto"];
    };
    EmailMessagePatchRequestDto: {
      accountId: string;
      addLabels?: string[];
      folder?: string;
      removeLabels?: string[];
      starred?: boolean;
      unread?: boolean;
    };
    EmailMessageResponseDto: {
      data: components['schemas']["EmailMessageDto"];
    };
    EmailSendAsDeletedDto: {
      deleted: boolean;
      email: string;
    };
    EmailSendAsDeletedResponseDto: {
      data: components['schemas']["EmailSendAsDeletedDto"];
    };
    EmailSendAsDto: {
      email: string;
      isDefault: boolean;
      name: string | null;
      replyTo: string | null;
      signature: components['schemas']["EmailSendAsSignatureDto"] | null;
      source: "provider" | "declared";
      type: "primary" | "alias" | "shared";
      verificationStatus: "accepted" | "pending" | "unverified";
    };
    EmailSendAsListResponseDto: {
      data: components['schemas']["EmailSendAsDto"][];
      meta: components['schemas']["EmailSendAsMetaDto"];
    };
    EmailSendAsMetaDto: {
      list: "provider" | "partial";
      providerSignatures: boolean;
    };
    EmailSendAsResponseDto: {
      data: components['schemas']["EmailSendAsDto"];
    };
    EmailSendAsSignatureDto: {
      html: string;
      id: string | null;
      source: "zernio" | "gmail";
      text: string | null;
    };
    EmailSharedMailboxDto: {
      accountId: string;
      addedAt: string;
      address: string;
      displayName: string | null;
      isActive: boolean;
      parentAccountId: string;
    };
    EmailSharedMailboxListResponseDto: {
      data: components['schemas']["EmailSharedMailboxDto"][];
    };
    EmailSharedMailboxResponseDto: {
      data: components['schemas']["EmailSharedMailboxDto"];
    };
    EmailSignatureDto: {
      accountId: string | null;
      createdAt: string;
      defaultFor: string[];
      html: string;
      id: string;
      name: string;
      text: string | null;
      updatedAt: string;
    };
    EmailSignatureListResponseDto: {
      data: components['schemas']["EmailSignatureDto"][];
    };
    EmailSignatureResponseDto: {
      data: components['schemas']["EmailSignatureDto"];
    };
    EmailThreadDto: {
      accountId: string;
      draftIds: string[];
      earliestMessageAt: string | null;
      folders: string[];
      hasAttachments: boolean;
      hasDrafts: boolean;
      id: string;
      labels: string[];
      latestMessageReceivedAt: string | null;
      latestMessageSentAt: string | null;
      messageIds: string[];
      participants: components['schemas']["EmailAddressDto"][];
      provider: "google" | "microsoft" | "imap";
      snippet: string;
      starred: boolean;
      subject: string;
      unread: boolean;
    };
    EmailThreadListResponseDto: {
      data: components['schemas']["EmailThreadDto"][];
      meta: components['schemas']["EmailListMetaDto"];
      pagination: components['schemas']["EmailCursorPaginationDto"];
    };
    EmailThreadResponseDto: {
      data: components['schemas']["EmailThreadWithMessagesDto"];
    };
    EmailThreadUpdateResponseDto: {
      data: components['schemas']["EmailThreadDto"];
    };
    EmailThreadWithMessagesDto: {
      accountId: string;
      draftIds: string[];
      earliestMessageAt: string | null;
      folders: string[];
      hasAttachments: boolean;
      hasDrafts: boolean;
      id: string;
      labels: string[];
      latestMessageReceivedAt: string | null;
      latestMessageSentAt: string | null;
      messageIds: string[];
      messages: components['schemas']["EmailMessageDto"][];
      participants: components['schemas']["EmailAddressDto"][];
      provider: "google" | "microsoft" | "imap";
      snippet: string;
      starred: boolean;
      subject: string;
      unread: boolean;
    };
    EmailTrashResponseDto: {
      data: components['schemas']["EmailTrashResultDto"];
    };
    EmailTrashResultDto: {
      id: string;
      trashed: boolean;
    };
    EnrollContactsDto: {
      channelIds?: string[];
      contactIds: string[];
    };
    EnrollContactsResponseDto: {
      enrolled: components['schemas']["SequenceEnrollmentDto"][];
      errors: components['schemas']["SequenceEnrollmentErrorDto"][];
      skipped: components['schemas']["SequenceEnrollmentSkipDto"][];
      success: true;
    };
    EstimateAdReachDto: {
      accountId: string;
      adAccountId: string;
      optimizationGoal: string;
      platform?: string;
      spec: components['schemas']["AdTargetingSpecDto"];
    };
    EventCampaignInputDto: {
      id?: string;
      name?: string;
    };
    EventClickIdsDto: {
      adct?: string;
      adroll_fpc?: string;
      alart?: string;
      aleid?: string;
      awc?: string;
      axwrt?: string;
      dclid?: string;
      epik?: string;
      fbc?: string;
      fbp?: string;
      gbraid?: string;
      gclid?: string;
      irclickid?: string;
      li_fat_id?: string;
      msclkid?: string;
      ndclid?: string;
      ob_click_id?: string;
      qclid?: string;
      rdt_cid?: string;
      rdt_uuid?: string;
      sccid?: string;
      scid?: string;
      tblci?: string;
      tdid?: string;
      ttclid?: string;
      ttp?: string;
      twclid?: string;
      uid2?: string;
      uid2Token?: string;
      wbraid?: string;
    };
    EventConsentDto: {
      adPersonalization?: "GRANTED" | "DENIED";
      adStorage?: "GRANTED" | "DENIED";
      adUserData?: "GRANTED" | "DENIED";
      analyticsStorage?: "GRANTED" | "DENIED";
    };
    EventCorrectionDto: {
      accountId: string;
      destinationId: string;
      error: string | null;
      platform: "metaads" | "klaviyo" | "mailchimp" | "attentive" | "impact" | "awin" | "taboolaads" | "outbrainads" | "tradedeskads" | "linkedinads" | "campaignmanager360" | "amazonads" | "redditads" | "snapchatads" | "microsoftads" | "customendpoint" | "spotifyads" | "quoraads" | "nextdoorads" | "criteoads" | "adrollads" | "applovinads" | "pinterestads" | "googleads" | "tiktokads" | "xads" | "openaiads" | null;
      status: "corrected" | "not_supported" | "failed";
    };
    EventDeliveryDto: {
      accountId: string;
      attempt: number;
      currencySent: string | null;
      destinationId: string;
      error: string | null;
      errorCode: string | null;
      platform: "metaads" | "klaviyo" | "mailchimp" | "attentive" | "impact" | "awin" | "taboolaads" | "outbrainads" | "tradedeskads" | "linkedinads" | "campaignmanager360" | "amazonads" | "redditads" | "snapchatads" | "microsoftads" | "customendpoint" | "spotifyads" | "quoraads" | "nextdoorads" | "criteoads" | "adrollads" | "applovinads" | "pinterestads" | "googleads" | "tiktokads" | "xads" | "openaiads" | null;
      sentAt: string;
      status: "sent" | "retrying" | "failed" | "dropped";
      valueSent: number | null;
    };
    EventDestinationInputDto: {
      accountId: string;
      adAccountId?: string;
      destinationId: string;
    };
    EventDestinationResponseDto: {
      destination: components['schemas']["ForwardingRuleDto"];
    };
    EventInputDto: {
      actionSource?: "web" | "app" | "offline" | "crm" | "phone_call" | "system_generated" | "business_messaging";
      campaign?: components['schemas']["EventCampaignInputDto"];
      consent?: components['schemas']["EventConsentDto"];
      currency?: "AED" | "AFN" | "ALL" | "AMD" | "AOA" | "ARS" | "AUD" | "AWG" | "AZN" | "BAM" | "BBD" | "BDT" | "BHD" | "BIF" | "BMD" | "BND" | "BOB" | "BOV" | "BRL" | "BSD" | "BTN" | "BWP" | "BYN" | "BZD" | "CAD" | "CDF" | "CHE" | "CHF" | "CHW" | "CLF" | "CLP" | "CNY" | "COP" | "COU" | "CRC" | "CUP" | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EGP" | "ERN" | "ETB" | "EUR" | "FJD" | "FKP" | "GBP" | "GEL" | "GHS" | "GIP" | "GMD" | "GNF" | "GTQ" | "GYD" | "HKD" | "HNL" | "HTG" | "HUF" | "IDR" | "ILS" | "INR" | "IQD" | "IRR" | "ISK" | "JMD" | "JOD" | "JPY" | "KES" | "KGS" | "KHR" | "KMF" | "KPW" | "KRW" | "KWD" | "KYD" | "KZT" | "LAK" | "LBP" | "LKR" | "LRD" | "LSL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MNT" | "MOP" | "MRU" | "MUR" | "MVR" | "MWK" | "MXN" | "MXV" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR" | "NZD" | "OMR" | "PAB" | "PEN" | "PGK" | "PHP" | "PKR" | "PLN" | "PYG" | "QAR" | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SBD" | "SCR" | "SDG" | "SEK" | "SGD" | "SHP" | "SLE" | "SOS" | "SRD" | "SSP" | "STN" | "SVC" | "SYP" | "SZL" | "THB" | "TJS" | "TMT" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH" | "UGX" | "USD" | "USN" | "UYI" | "UYU" | "UYW" | "UZS" | "VED" | "VES" | "VND" | "VUV" | "WST" | "XAD" | "XAF" | "XAG" | "XAU" | "XBA" | "XBB" | "XBC" | "XBD" | "XCD" | "XCG" | "XDR" | "XOF" | "XPD" | "XPF" | "XPT" | "XSU" | "XTS" | "XUA" | "XXX" | "YER" | "ZAR" | "ZMW" | "ZWG";
      eventId: string;
      eventName: string;
      eventTime: number;
      items?: components['schemas']["AdConversionItemDto"][];
      messaging?: components['schemas']["EventMessagingDto"];
      platformData?: Record<string, unknown>;
      sourceUrl?: string;
      user: components['schemas']["EventUserDto"];
      value?: number;
    };
    EventMessagingDto: {
      channel: "whatsapp" | "messenger" | "instagram_direct";
      ctwaClid?: string;
      instagramBusinessAccountId?: string;
      instagramScopedUserId?: string;
      pageId?: string;
      pageScopedUserId?: string;
      wabaId?: string;
    };
    EventNameCountDto: {
      events: number;
      name: string;
    };
    EventUserDto: {
      city?: string;
      clickIds?: components['schemas']["EventClickIdsDto"];
      country?: string;
      dob?: string;
      email?: string;
      externalId?: string;
      firstName?: string;
      gender?: string;
      ipAddress?: string;
      lastName?: string;
      leadId?: string;
      phone?: string;
      state?: string;
      userAgent?: string;
      visitorId?: string;
      zip?: string;
    };
    EventUtmDto: {
      campaign: string | null;
      content: string | null;
      medium: string | null;
      source: string | null;
    };
    EventsAccuracyDeliveriesDto: {
      accepted: number;
      events: number;
      failed: number;
      retrying: number;
    };
    EventsAccuracyDestinationDto: {
      accepted: number;
      accountId: string;
      accountName: string;
      accuracy: number | null;
      deliveries: components['schemas']["EventsAccuracyDeliveriesDto"];
      destinationId: string;
      failed: number;
      failureReasons: components['schemas']["EventsAccuracyFailureReasonDto"][];
      match: components['schemas']["EventsAccuracyMatchDto"];
      matchRate: number | null;
      notSent: number;
      platform: "metaads" | "klaviyo" | "mailchimp" | "attentive" | "impact" | "awin" | "taboolaads" | "outbrainads" | "tradedeskads" | "linkedinads" | "campaignmanager360" | "amazonads" | "redditads" | "snapchatads" | "microsoftads" | "customendpoint" | "spotifyads" | "quoraads" | "nextdoorads" | "criteoads" | "adrollads" | "applovinads" | "pinterestads" | "googleads" | "tiktokads" | "xads" | "openaiads";
      profileId: string;
      retrying: number;
      ruleId: string;
      sales: number;
      sent: number;
    };
    EventsAccuracyFailureReasonDto: {
      code: string;
      events: number;
      example: string;
    };
    EventsAccuracyMatchDto: {
      clickId: number;
      email: number;
      events: number;
      externalId: number;
      identified: number;
      phone: number;
    };
    EventsAccuracyResponseDto: {
      destinations: components['schemas']["EventsAccuracyDestinationDto"][];
      period: "today" | "7d" | "30d" | "90d";
    };
    EventsBreakdownCampaignDto: {
      campaignId: string | null;
      conversions: number;
      name: string | null;
      platform: string | null;
      reason: "not_from_an_ad" | "campaign_not_found" | null;
      value: number;
    };
    EventsBreakdownDto: {
      campaigns: components['schemas']["EventsBreakdownCampaignDto"][];
      events: components['schemas']["EventsBreakdownEventDto"][];
      sources: components['schemas']["EventsBreakdownSourceDto"][];
    };
    EventsBreakdownEventDto: {
      conversions: number;
      eventName: string;
    };
    EventsBreakdownSourceDto: {
      conversions: number;
      source: "api" | "relay" | "hubspot" | "meta_leads" | "google_leads" | "linkedin_leads" | "tiktok_leads" | "shopify" | "woocommerce" | "stripe" | "paddle" | "whop" | "chargebee" | "web" | "salesforce" | "gohighlevel" | "postback" | "form_leads" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24";
    };
    EventsDailyDayDto: {
      accepted: number;
      byEvent: Record<string, number>;
      conversions: number;
      day: string;
      fromAds: number;
      matched: number;
      sent: number;
      value: number;
      valueSent: number;
    };
    EventsDailyPlatformDayDto: {
      accepted: number;
      day: string;
      sent: number;
    };
    EventsDailyPlatformDto: {
      accepted: number;
      days: components['schemas']["EventsDailyPlatformDayDto"][];
      platform: "metaads" | "klaviyo" | "mailchimp" | "attentive" | "impact" | "awin" | "taboolaads" | "outbrainads" | "tradedeskads" | "linkedinads" | "campaignmanager360" | "amazonads" | "redditads" | "snapchatads" | "microsoftads" | "customendpoint" | "spotifyads" | "quoraads" | "nextdoorads" | "criteoads" | "adrollads" | "applovinads" | "pinterestads" | "googleads" | "tiktokads" | "xads" | "openaiads";
      sent: number;
    };
    EventsDailyPreviousDto: {
      days: components['schemas']["EventsDailyDayDto"][];
      pixelMissed: Record<string, unknown>[] | null;
      totals: components['schemas']["EventsDailyTotalsDto"];
    };
    EventsDailyTotalsDto: {
      accepted: number;
      conversions: number;
      counted: number;
      currency: string | null;
      fromAds: number;
      matched: number;
      sent: number;
      value: number;
      valueSent: number;
    };
    EventsDuplicatesRemovedDto: {
      pixelCopiesMerged: number;
      repeatsNotSent: number;
    };
    EventsOverviewDailyResponseDto: {
      breakdown: components['schemas']["EventsBreakdownDto"];
      days: components['schemas']["EventsDailyDayDto"][];
      duplicatesRemoved: components['schemas']["EventsDuplicatesRemovedDto"] | null;
      eventNames: string[];
      period: "today" | "7d" | "30d" | "90d";
      pixelMissed: Record<string, unknown>[] | null;
      platforms: components['schemas']["EventsDailyPlatformDto"][];
      previous: components['schemas']["EventsDailyPreviousDto"];
      totals: components['schemas']["EventsDailyTotalsDto"];
    };
    EventsOverviewDroppedDto: {
      consentDenied: number;
      consentMissing: number;
      invalid: number;
    };
    EventsOverviewEventNameDto: {
      eventName: string;
      fromWebsite: boolean;
      serverSources: string[];
      serverToday: number;
      websiteToday: number;
    };
    EventsOverviewPlatformDto: {
      accountId: string;
      accountName: string;
      destinationId: string;
      destinationName: string;
      droppedToday: components['schemas']["EventsOverviewDroppedDto"];
      failedToday: number;
      fixUrl: string | null;
      lastError: string | null;
      lastEventName: string | null;
      lastSentAt: string | null;
      platform: "metaads" | "klaviyo" | "mailchimp" | "attentive" | "impact" | "awin" | "taboolaads" | "outbrainads" | "tradedeskads" | "linkedinads" | "campaignmanager360" | "amazonads" | "redditads" | "snapchatads" | "microsoftads" | "customendpoint" | "spotifyads" | "quoraads" | "nextdoorads" | "criteoads" | "adrollads" | "applovinads" | "pinterestads" | "googleads" | "tiktokads" | "xads" | "openaiads";
      profileId: string;
      sentToday: number;
    };
    EventsOverviewResponseDto: {
      eventNames: components['schemas']["EventsOverviewEventNameDto"][];
      platforms: components['schemas']["EventsOverviewPlatformDto"][];
      sites: Record<string, unknown>[];
      sources: components['schemas']["EventsOverviewSourceDto"][];
      today: components['schemas']["EventsOverviewTodayDto"];
      website: Record<string, unknown> | null;
    };
    EventsOverviewSourceDto: {
      eventsToday: number;
      label: string;
      lastSeenAt: string | null;
      source: "api" | "relay" | "hubspot" | "meta_leads" | "google_leads" | "linkedin_leads" | "tiktok_leads" | "shopify" | "woocommerce" | "stripe" | "paddle" | "whop" | "chargebee" | "web" | "salesforce" | "gohighlevel" | "postback" | "form_leads" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24";
      state: "on" | "available" | "connect";
    };
    EventsOverviewTodayDto: {
      accepted: number;
      conversions: number;
      counted: number;
      currency: string | null;
      matched: number;
      sent: number;
      value: number;
    };
    ExchangeOAuthTokenDto: {
      client_id: string;
      code?: string;
      code_verifier?: string;
      grant_type: "authorization_code" | "refresh_token";
      redirect_uri?: string;
      refresh_token?: string;
      resource?: string;
    };
    ExternalPostDto: {
      accountId: string;
      id: string;
      mediaItems?: components['schemas']["ExternalPostMediaItemDto"][];
      platform: string;
      platformPostId: string;
      publishedAt: string;
      syncedAt: string;
    };
    ExternalPostListItemDto: {
      accountId: string;
      content: string | null;
      id: string;
      mediaItems?: components['schemas']["ExternalPostMediaItemDto"][];
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon";
      platformPostId: string;
      publishedAt: string;
      syncedAt: string;
    };
    ExternalPostMediaItemDto: {
      altText?: string;
      mediaStatus?: "available" | "unavailable";
      thumbnail?: string | null;
      type: "image" | "video";
      unavailableReason?: "platform_withheld";
      url: string | null;
    };
    ExternalPostsPaginationDto: {
      limit: number;
      page: number;
      pages: number;
      total: number;
    };
    FacebookAccountPageDto: {
      category?: string;
      fan_count?: number;
      id: string;
      name: string;
      username?: string;
    };
    FacebookAlbumDto: {
      count: number | null;
      createdTime: string | null;
      description: string | null;
      id: string;
      name: string | null;
    };
    FacebookAlbumPageDto: {
      data: components['schemas']["FacebookAlbumDto"][];
      nextCursor: string | null;
    };
    FacebookBlockedUserDto: {
      id: string;
      name: string | null;
    };
    FacebookBlockedUserPageDto: {
      data: components['schemas']["FacebookBlockedUserDto"][];
      nextCursor: string | null;
    };
    FacebookBlockedUserRefDto: {
      psid?: string;
      userId?: string;
    };
    FacebookDemographicsDto: {
      city?: components['schemas']["AudienceSegmentDto"][];
      country?: components['schemas']["AudienceSegmentDto"][];
    };
    FacebookDemographicsResponseDto: {
      accountId: string;
      demographics: components['schemas']["FacebookDemographicsDto"];
      metric: "follower_demographics";
      note: string;
      platform: "facebook";
      snapshotDate: string | null;
      success: true;
    };
    FacebookMessengerMenuActionDto: {
      payload?: string;
      title: string;
      type: "postback" | "web_url";
      url?: string;
      webview_height_ratio?: "compact" | "tall" | "full";
    };
    FacebookMessengerMenuItemDto: {
      call_to_actions?: components['schemas']["FacebookMessengerMenuActionDto"][];
      payload?: string;
      title: string;
      type: "postback" | "web_url" | "nested";
      url?: string;
      webview_height_ratio?: "compact" | "tall" | "full";
    };
    FacebookMessengerMenuResponseDto: {
      data: components['schemas']["FacebookMessengerMenuItemDto"][];
    };
    FacebookPageImagesDto: {
      coverPhotoId: string | null;
      coverUrl: string | null;
      isDefaultPicture: boolean;
      pictureUrl: string | null;
    };
    FacebookPageInfoDto: {
      about: string | null;
      description: string | null;
      emails: string[];
      hours: Record<string, string>;
      phone: string | null;
      website: string | null;
    };
    FacebookPageInsightUnavailableMetricDto: {
      message: string;
      metric: "page_media_view" | "page_views_total" | "page_post_engagements" | "page_video_views" | "page_video_view_time" | "page_follows" | "followers_gained" | "followers_lost" | "content_monetization_earnings" | "monetization_approximate_earnings";
      reason: "not_enrolled" | "permission_missing" | "unsupported_metric" | "no_data" | "unreadable_value" | "mixed_currency" | "upstream_error";
    };
    FacebookPageInsightsDateRangeDto: {
      since: string;
      until: string;
    };
    FacebookPageInsightsResponseDto: {
      accountId: string;
      breakdown?: string;
      dataDelay: "Meta page insights may be delayed up to 24 hours. Metrics reflect the current (post-November 2025) Graph API names. Monetization earnings are approximate and Meta restates them after the fact.";
      dateRange: components['schemas']["FacebookPageInsightsDateRangeDto"];
      metricType: "time_series" | "total_value";
      metrics: Record<string, {
        breakdowns?: {
          dimension?: string;
          value?: number;
        }[];
        currency?: string | null;
        total: number;
        unit?: "micro_amount" | "unspecified";
        values?: {
          date: string;
          value: number;
        }[];
      }>;
      platform: "facebook";
      success: true;
      unavailableMetrics?: components['schemas']["FacebookPageInsightUnavailableMetricDto"][];
    };
    FacebookPageSelectionAccountDto: {
      accountId: string;
      displayName: string;
      isActive: boolean;
      platform: "facebook";
      profilePicture?: string;
      selectedPageName: string;
      username: string;
    };
    FacebookPageSelectionListResponseDto: {
      pages: components['schemas']["FacebookPageSelectionPageDto"][];
    };
    FacebookPageSelectionPageDto: {
      access_token: string;
      category?: string;
      id: string;
      name: string;
      tasks: string[];
      username?: string;
    };
    FacebookPageSelectionRequestDto: {
      pageId: string;
      profileId: string;
      redirect_url?: string;
      tempToken: string;
      userProfile: components['schemas']["FacebookPageSelectionUserProfileDto"];
    };
    FacebookPageSelectionResponseDto: {
      account: components['schemas']["FacebookPageSelectionAccountDto"];
      message: string;
      redirect_url?: string;
    };
    FacebookPageSelectionUserProfileDto: {
      id?: string;
      name?: string;
      profilePicture?: string;
    };
    FacebookPagesResponseDto: {
      cached: boolean;
      pages: components['schemas']["FacebookAccountPageDto"][];
      selectedPageId: string;
    };
    FacebookPostAuthorDto: {
      id: string;
      name: string | null;
    };
    FacebookPostEarningUnavailableMetricDto: {
      message: string;
      metric: "content_monetization_earnings" | "monetization_approximate_earnings";
      reason: "not_enrolled" | "permission_missing" | "unsupported_metric" | "no_data" | "unreadable_value" | "mixed_currency" | "upstream_error";
    };
    FacebookPostEarningsResponseDto: {
      accountId: string;
      dataDelay: "Meta restates monetization earnings after the fact. Per-post earnings are lifetime cumulative and must not be summed across dates.";
      metrics: Record<string, {
        currency: string | null;
        total: number;
        unit: "micro_amount" | "unspecified";
      }>;
      period: "lifetime";
      platform: "facebook";
      postId: string;
      success: true;
      unavailableMetrics?: components['schemas']["FacebookPostEarningUnavailableMetricDto"][];
    };
    FacebookPostMediaDto: {
      mediaItems: components['schemas']["FacebookPostMediaItemDto"][];
      mediaType: "image" | "video" | "carousel" | "text";
      thumbnailUrl: string;
    };
    FacebookPostMediaItemDto: {
      thumbnail?: string;
      type: "image" | "video";
      url: string;
    };
    FacebookPostReactionsDto: {
      accountId: string;
      breakdown: components['schemas']["FacebookReactionBreakdownDto"];
      lastUpdated: string;
      platform: "facebook";
      postId: string;
      total: number;
      username: string;
    };
    FacebookReactionBreakdownDto: {
      angry: number;
      care: number;
      haha: number;
      like: number;
      love: number;
      sad: number;
      wow: number;
    };
    FacebookTaggedPostDto: {
      createdTime: string | null;
      from: components['schemas']["FacebookPostAuthorDto"] | null;
      id: string;
      message: string | null;
      permalinkUrl: string | null;
      pictureUrl: string | null;
      taggedTime: string | null;
    };
    FacebookTaggedPostsResponseDto: {
      data: components['schemas']["FacebookTaggedPostDto"][];
      nextCursor: string | null;
    };
    FacebookUserBlockedDto: {
      blocked: boolean;
      id: string;
    };
    FacebookUserUnblockedDto: {
      id: string;
      unblocked: boolean;
    };
    FacebookVisitorPostDto: {
      createdTime: string | null;
      from: components['schemas']["FacebookPostAuthorDto"] | null;
      id: string;
      media: components['schemas']["FacebookPostMediaDto"] | null;
      message: string | null;
      permalinkUrl: string | null;
    };
    FacebookVisitorPostsResponseDto: {
      data: components['schemas']["FacebookVisitorPostDto"][];
      nextCursor: string | null;
    };
    FeedbackAgentDto: {
      model?: string;
      name?: string;
    };
    FeedbackReceiptDto: {
      duplicate: boolean;
      id: string;
      status: "received";
    };
    FetchMetaAdRequestDto: {
      accountId?: string;
      metaAdId: string;
    };
    FetchMetaAdResponseDto: {
      ad: components['schemas']["FetchedMetaAdDto"];
    };
    FetchedMetaAdCreativeDto: {
      body: string | null;
      id: string;
      imageUrl: string | null;
      name: string | null;
      objectStoryId: string | null;
      thumbnailUrl: string | null;
      title: string | null;
    };
    FetchedMetaAdDto: {
      accountId: string;
      adType: "boost" | "standalone";
      configuredStatus: string | null;
      creative: components['schemas']["FetchedMetaAdCreativeDto"] | null;
      currency: string;
      effectiveObjectStoryId: string | null;
      effectiveStatus: string | null;
      id: string;
      lastSyncedAt: string;
      name: string;
      platform: string;
      platformAdAccountId: string;
      platformAdId: string;
      platformAdSetId: string | null;
      platformCampaignId: string | null;
      platformCreatedAt: string | null;
      platformUpdatedAt: string | null;
      status: "active" | "paused" | "pending_review" | "rejected" | "completed" | "cancelled" | "error";
    };
    FileItemDto: {
      accountId: string;
      createdAt: string | null;
      downloadable: boolean;
      exportMimeType?: string;
      id: string;
      kind: "file" | "folder";
      mimeType: string | null;
      modifiedAt: string | null;
      name: string;
      parentId: string | null;
      provider: "google" | "microsoft";
      size: number | null;
      trashed: boolean;
      webUrl: string | null;
    };
    FileListResponseDto: {
      data: components['schemas']["FileItemDto"][];
      pagination: components['schemas']["FilePaginationDto"];
    };
    FilePaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    FilePickerSessionDto: {
      expiresAt: string;
      id: string;
      url: string;
    };
    FilePickerSessionResponseDto: {
      data: components['schemas']["FilePickerSessionDto"];
    };
    FileResponseDto: {
      data: components['schemas']["FileItemDto"];
    };
    FileShareLinkDto: {
      scope: "anyone_with_link";
      url: string;
    };
    FileShareLinkResponseDto: {
      data: components['schemas']["FileShareLinkDto"];
    };
    FollowerStatsDateRangeDto: {
      from: string;
      to: string;
    };
    FollowerStatsPointDto: {
      date: string;
      followers: number;
    };
    FollowerStatsResponseDto: {
      accounts: components['schemas']["AccountWithFollowerStatsDto"][];
      dateRange: components['schemas']["FollowerStatsDateRangeDto"];
      granularity: "daily" | "weekly" | "monthly";
      stats: Record<string, components['schemas']["FollowerStatsPointDto"][]>;
    };
    ForgotPasswordDto: {
      email: string;
    };
    ForgotPasswordResultDto: {
      reset: "pending";
    };
    ForwardEmailRequestDto: {
      accountId: string;
      appendSignature?: boolean;
      attachments?: components['schemas']["EmailAttachmentInputDto"][];
      bcc?: components['schemas']["EmailAddressDto"][];
      cc?: components['schemas']["EmailAddressDto"][];
      excludeAttachmentIds?: string[];
      from?: string;
      fromName?: string;
      html?: string;
      includeAttachments?: boolean;
      metadata?: Record<string, string>;
      replyTo?: components['schemas']["EmailAddressDto"][];
      signatureId?: string;
      subject?: string;
      text?: string;
      to: components['schemas']["EmailAddressDto"][];
      trackLinks?: boolean;
      trackOpens?: boolean;
      trackReplies?: boolean;
    };
    ForwardingRuleDto: {
      accountId: string;
      adAccountId: string | null;
      createdAt: string;
      destinationId: string;
      eventNameMap: Record<string, string> | null;
      eventNames: string[] | null;
      eventValues: Record<string, {
        amount?: number;
        currency?: string;
        mode: "original" | "fixed" | "percent";
      }> | null;
      id: string;
      platform: "metaads" | "klaviyo" | "mailchimp" | "attentive" | "impact" | "awin" | "taboolaads" | "outbrainads" | "tradedeskads" | "linkedinads" | "campaignmanager360" | "amazonads" | "redditads" | "snapchatads" | "microsoftads" | "customendpoint" | "spotifyads" | "quoraads" | "nextdoorads" | "criteoads" | "adrollads" | "applovinads" | "pinterestads" | "googleads" | "tiktokads" | "xads" | "openaiads";
      profileId: string;
      sources: Array<"api" | "relay" | "hubspot" | "meta_leads" | "google_leads" | "linkedin_leads" | "tiktok_leads" | "shopify" | "woocommerce" | "stripe" | "paddle" | "whop" | "chargebee" | "web" | "salesforce" | "gohighlevel" | "postback" | "form_leads" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24"> | null;
      valueCondition: components['schemas']["ForwardingRuleValueConditionDto"] | null;
      valueOverride: components['schemas']["ForwardingRuleValueOverrideDto"];
    };
    ForwardingRuleResponseDto: {
      forwardingRule: components['schemas']["ForwardingRuleDto"];
    };
    ForwardingRuleValueConditionDto: {
      amount: number;
      operator: "gt" | "lt" | "eq";
    };
    ForwardingRuleValueOverrideDto: {
      amount?: number | null;
      mode: "original" | "fixed" | "percent";
    };
    GenerateAdPreviewsDto: {
      accountId: string;
      adAccountId: string;
      creativeSpec?: Record<string, unknown>;
      existingCreativeId?: string;
      formats?: string[];
      platform?: string;
    };
    GenerateAdPreviewsResponseDto: {
      previews: components['schemas']["AdPreviewItemDto"][];
    };
    GenericCreateLikeValidatePostPlatformDto: {
      accountId?: string;
      options?: Record<string, unknown>;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon";
    };
    GenericCreatePostPlatformDto: {
      accountId: string;
      customContent?: string;
      customMedia?: components['schemas']["PostMediaItemDto"][];
      options?: Record<string, unknown>;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon";
      platformSpecificData?: Record<string, unknown>;
      scheduledFor?: string;
    };
    GenericValidatePostDto: {
      content: string;
      options?: Record<string, unknown>;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon";
    };
    GetAgentSkillResponseDto: {
      skill: components['schemas']["AgentSkillDetailDto"];
    };
    GetEventResponseDto: {
      after: Record<string, unknown>[];
      deliveries: components['schemas']["EventDeliveryDto"][];
      event: components['schemas']["StoredEventDto"];
      touches: Record<string, unknown>[];
    };
    GetPostResponseDto: {
      mediaIds: string[];
      mediaItems: components['schemas']["PostMediaItemDto"][];
      post: components['schemas']["PostDetailDto"];
      targets: components['schemas']["PostDetailTargetDto"][];
    };
    GetUserResponseDto: {
      user?: components['schemas']["WorkspaceUserDto"];
    };
    GetWhatsAppPhoneNumberResponseDto: {
      phoneNumber: components['schemas']["WhatsAppPhoneNumberDetailDto"];
    };
    GmbLocationSummaryDto: {
      accountId: string;
      id: string;
      name: string;
    };
    GohighlevelAdAccountChoiceDto: {
      accountId: string;
      adAccountId: string | null;
      name: string | null;
      platform: string;
    };
    GohighlevelAdsSetupDto: {
      adAccountsToChoose: components['schemas']["GohighlevelAdAccountChoiceDto"][];
      hasAdAccount: boolean;
      ruleTakesGohighlevel: boolean;
    };
    GohighlevelSettingsDto: {
      _id: string;
      adsSetup: components['schemas']["GohighlevelAdsSetupDto"];
      companyId: string | null;
      dealCurrency: string | null;
      installedBy: string | null;
      locationId: string;
      locationName: string | null;
      logDeliveryStatus: boolean;
      logMessages: boolean;
      mirrorConversations: boolean;
      platform: "gohighlevel";
      relayConversions: boolean;
      reportToAds: boolean;
      syncAdLeads: boolean;
      syncContacts: boolean;
      writeBackAttribution: boolean;
    };
    GohighlevelSettingsResponseDto: {
      account: components['schemas']["GohighlevelSettingsDto"];
    };
    GoogleAccountAssetsUpdatedDto: {
      customerId: string;
      updated: number;
    };
    GoogleAccountBudgetDto: {
      accountBudgetId: string;
      approvedSpendingLimitMicros: string | null;
      approvedSpendingLimitType: string | null;
      billingSetupId: string | null;
      pendingProposalId: string | null;
      status: "PENDING" | "APPROVED" | "CANCELLED" | "UNKNOWN";
    };
    GoogleAccountCallAssetAddedDto: {
      callAssets: components['schemas']["GoogleCreatedCallAssetDto"][];
      customerId: string;
    };
    GoogleAccountCallAssetDto: {
      adSchedule: components['schemas']["GoogleCallAssetScheduleWindowDto"][];
      assetId: string;
      assetResourceName: string;
      conversionAction: string;
      conversionReportingState: string;
      countryCode: string;
      customerAssetResourceName: string;
      phoneNumber: string;
      status: string;
    };
    GoogleAccountCallAssetListDto: {
      cachedAt: string | null;
      callAssets: components['schemas']["GoogleAccountCallAssetDto"][];
      customerId: string;
      stale: boolean;
    };
    GoogleAccountCallAssetRequestDto: {
      accountId: string;
      adAccountId?: string;
      callAssets: components['schemas']["GoogleCallAssetDto"][];
      customerId?: string;
      stage?: boolean;
    };
    GoogleAccountCallAssetUpdateRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      stage?: boolean;
      updates: components['schemas']["GoogleCallAssetUpdateDto"][];
    };
    GoogleAccountCalloutAddedDto: {
      callouts: components['schemas']["GoogleCreatedCalloutDto"][];
      customerId: string;
    };
    GoogleAccountCalloutDto: {
      assetId: string;
      status: string;
      text: string;
    };
    GoogleAccountCalloutListDto: {
      cachedAt: string | null;
      callouts: components['schemas']["GoogleAccountCalloutDto"][];
      customerId: string;
      stale: boolean;
    };
    GoogleAccountCalloutRequestDto: {
      accountId: string;
      adAccountId?: string;
      callouts: string[];
      customerId?: string;
      stage?: boolean;
    };
    GoogleAccountCalloutUpdateRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      stage?: boolean;
      updates: components['schemas']["GoogleCalloutUpdateDto"][];
    };
    GoogleAccountGoalDto: {
      biddable: boolean;
      category: string;
      conversionActions: components['schemas']["GoogleGoalActionDto"][];
      origin: string;
      resourceName: string;
    };
    GoogleAccountGoalListDto: {
      cachedAt: string | null;
      customerId: string;
      goals: components['schemas']["GoogleAccountGoalDto"][];
      stale: boolean;
    };
    GoogleAccountGoalsRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      goals: components['schemas']["GoogleGoalChangeDto"][];
      stage?: boolean;
    };
    GoogleAccountRemovedDto: {
      customerId: string;
      removed: boolean;
    };
    GoogleAccountSitelinkAddedDto: {
      customerId: string;
      sitelinks: components['schemas']["GoogleCreatedSitelinkDto"][];
    };
    GoogleAccountSitelinkDto: {
      assetId: string;
      assetResourceName: string;
      customerAssetResourceName: string;
      description1?: string;
      description2?: string;
      linkUrl: string;
      status: string;
      text: string;
    };
    GoogleAccountSitelinkListDto: {
      cachedAt: string | null;
      customerId: string;
      sitelinks: components['schemas']["GoogleAccountSitelinkDto"][];
      stale: boolean;
    };
    GoogleAccountSitelinkRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      sitelinks: components['schemas']["GoogleNewSitelinkDto"][];
      stage?: boolean;
    };
    GoogleAccountSitelinkUpdateRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      stage?: boolean;
      updates: components['schemas']["GoogleSitelinkUpdateDto"][];
    };
    GoogleAccountSnippetAddedDto: {
      customerId: string;
      structuredSnippets: components['schemas']["GoogleCreatedSnippetDto"][];
    };
    GoogleAccountSnippetDto: {
      assetId: string;
      assetResourceName: string;
      customerAssetResourceName: string;
      header: string;
      status: string;
      values: string[];
    };
    GoogleAccountSnippetListDto: {
      cachedAt: string | null;
      customerId: string;
      stale: boolean;
      structuredSnippets: components['schemas']["GoogleAccountSnippetDto"][];
    };
    GoogleAccountSnippetRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      stage?: boolean;
      structuredSnippets: components['schemas']["GoogleSnippetFieldsDto"][];
    };
    GoogleAccountSnippetUpdateRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      stage?: boolean;
      updates: components['schemas']["GoogleSnippetUpdateDto"][];
    };
    GoogleAdGroupAssetListDto: {
      adGroupId: string;
      cachedAt: string | null;
      callouts: components['schemas']["GoogleLinkedCalloutDto"][];
      images: components['schemas']["GoogleLinkedImageDto"][];
      sitelinks: components['schemas']["GoogleLinkedSitelinkDto"][];
      stale: boolean;
      structuredSnippets: components['schemas']["GoogleLinkedSnippetDto"][];
    };
    GoogleAdGroupAssetsCreatedDto: {
      adGroupId: string;
      calloutAssetResourceNames: string[];
      imageAssetResourceNames: string[];
      sitelinkAssetResourceNames: string[];
      structuredSnippetAssetResourceNames: string[];
    };
    GoogleAdGroupAssetsRequestDto: {
      accountId: string;
      adAccountId?: string;
      callouts?: string[];
      customerId?: string;
      sitelinks?: components['schemas']["GoogleNewSitelinkDto"][];
      stage?: boolean;
      structuredSnippets?: components['schemas']["GoogleSnippetFieldsDto"][];
    };
    GoogleAdGroupCreatedDto: {
      adSetId: string;
      campaignId: string;
      excludedUserLists?: string[];
    };
    GoogleAdGroupRequestDto: {
      accountId: string;
      adAccountId?: string;
      campaignId: string;
      customerId?: string;
      excludedUserLists?: string[];
      maxCpc?: number;
      name: string;
      platform: "google";
      status?: "ACTIVE" | "PAUSED";
    };
    GoogleAdScheduleDto: {
      cachedAt: string | null;
      campaignId: string;
      performance?: components['schemas']["GoogleSchedulePerformanceDto"];
      schedule: components['schemas']["GoogleScheduleWindowDto"][];
      servesAroundTheClock: boolean;
      stale: boolean;
    };
    GoogleAdScheduleRequestDto: {
      accountId?: string;
      adAccountId?: string;
      customerId?: string;
      schedule: components['schemas']["GoogleScheduleWindowRequestDto"][];
      stage?: boolean;
    };
    GoogleAdScheduleUpdateDto: {
      campaignId: string;
      schedule: components['schemas']["GoogleScheduleWindowDto"][];
      servesAroundTheClock: boolean;
    };
    GoogleAdsAttachCampaignAssetsRequestDto: {
      accountId: string;
      callouts?: string[];
      customerId?: string;
      sitelinks?: components['schemas']["GoogleAdsSitelinkDto"][];
      structuredSnippets?: components['schemas']["GoogleAdsStructuredSnippetDto"][];
    };
    GoogleAdsAttachCampaignAssetsResponseDto: {
      calloutAssetResourceNames: string[];
      campaignId: string;
      customerId: string;
      sitelinkAssetResourceNames: string[];
      structuredSnippetAssetResourceNames: string[];
    };
    GoogleAdsConversionAdjustmentDto: {
      adjustmentTime: number;
      adjustmentType: "RETRACTION" | "RESTATEMENT" | "ENHANCEMENT";
      conversionTime?: number;
      currency?: string;
      gclid?: string;
      orderId?: string;
      restatementValue?: number;
      user?: components['schemas']["GoogleAdsConversionAdjustmentUserDto"];
      userAgent?: string;
    };
    GoogleAdsConversionAdjustmentFailureDto: {
      adjustmentIndex: number;
      code: string;
      message: "Google Ads rejected this conversion adjustment";
    };
    GoogleAdsConversionAdjustmentUserDto: {
      email?: string;
      phone?: string;
    };
    GoogleAdsConversionAdjustmentsRequestDto: {
      accountId: string;
      adjustments: components['schemas']["GoogleAdsConversionAdjustmentDto"][];
      destinationId: string;
    };
    GoogleAdsConversionAdjustmentsResponseDto: {
      adjustmentsFailed: number;
      adjustmentsReceived: number;
      failures: components['schemas']["GoogleAdsConversionAdjustmentFailureDto"][];
      jobId: string | null;
      platform: "googleads";
    };
    GoogleAdsHistoricalMetricsRequestDto: {
      accountId: string;
      countries?: string[];
      customerId?: string;
      includeAdultKeywords?: boolean;
      includeAverageCpc?: boolean;
      keywords: string[];
      languageConstantId?: string;
      network?: "GOOGLE_SEARCH" | "GOOGLE_SEARCH_AND_PARTNERS";
    };
    GoogleAdsHistoricalMetricsResponseDto: {
      customerId: string;
      data: components['schemas']["GoogleAdsKeywordIdeaDto"][];
    };
    GoogleAdsKeywordDto: {
      adSetId: string;
      adSetName: string | null;
      adSetStatus: string | null;
      campaignId: string;
      campaignName: string | null;
      campaignStatus: string | null;
      id: string;
      keyword: string;
      matchType: "exact" | "phrase" | "broad" | "unknown";
      negative: boolean;
      status: "active" | "paused";
    };
    GoogleAdsKeywordIdeaDto: {
      closeVariants: string[];
      keywordMetrics: components['schemas']["GoogleAdsKeywordMetricsDto"] | null;
      text: string;
    };
    GoogleAdsKeywordIdeasRequestDto: {
      accountId: string;
      countries?: string[];
      customerId?: string;
      includeAdultKeywords?: boolean;
      languageConstantId?: string;
      network?: "GOOGLE_SEARCH" | "GOOGLE_SEARCH_AND_PARTNERS";
      pageSize?: number;
      pageToken?: string;
      seedKeywords?: string[];
      seedUrl?: string;
    };
    GoogleAdsKeywordIdeasResponseDto: {
      customerId: string;
      data: components['schemas']["GoogleAdsKeywordIdeaDto"][];
      paging: components['schemas']["GoogleAdsPagingDto"];
      totalSize: string | null;
    };
    GoogleAdsKeywordListResponseDto: {
      customerId: string;
      keywords: components['schemas']["GoogleAdsKeywordDto"][];
      paging: components['schemas']["GoogleAdsPagingDto"];
    };
    GoogleAdsKeywordMetricsDto: {
      averageCpcMicros: string | null;
      avgMonthlySearches: string | null;
      competition: string | null;
      competitionIndex: string | null;
      highTopOfPageBidMicros: string | null;
      lowTopOfPageBidMicros: string | null;
      monthlySearchVolumes: components['schemas']["GoogleAdsMonthlySearchVolumeDto"][];
    };
    GoogleAdsLocalServicesConversationDto: {
      channel: string | null;
      eventDateTime: string | null;
      id: string | null;
      message: components['schemas']["GoogleAdsLocalServicesMessageDto"] | null;
      participantType: string | null;
      phoneCall: components['schemas']["GoogleAdsLocalServicesPhoneCallDto"] | null;
    };
    GoogleAdsLocalServicesConversationListResponseDto: {
      customerId: string;
      data: components['schemas']["GoogleAdsLocalServicesConversationDto"][];
      paging: components['schemas']["GoogleAdsPagingDto"];
    };
    GoogleAdsLocalServicesLeadContactDto: {
      consumerName: string | null;
      email: string | null;
      phoneNumber: string | null;
    };
    GoogleAdsLocalServicesLeadDto: {
      categoryId: string | null;
      charged: boolean;
      contact: components['schemas']["GoogleAdsLocalServicesLeadContactDto"] | null;
      createdTime: string | null;
      creditState: string | null;
      creditStateLastUpdate: string | null;
      id: string | null;
      leadType: string | null;
      locale: string | null;
      serviceId: string | null;
      status: string | null;
    };
    GoogleAdsLocalServicesLeadListResponseDto: {
      customerId: string;
      data: components['schemas']["GoogleAdsLocalServicesLeadDto"][];
      paging: components['schemas']["GoogleAdsPagingDto"];
    };
    GoogleAdsLocalServicesMessageDto: {
      attachmentUrls: string[];
      text: string | null;
    };
    GoogleAdsLocalServicesPhoneCallDto: {
      callDurationMillis: number | null;
      callRecordingUrl: string | null;
    };
    GoogleAdsMonthlySearchVolumeDto: {
      month: string;
      monthlySearches: string;
      year: string;
    };
    GoogleAdsPagingDto: {
      nextPageToken: string | null;
    };
    GoogleAdsSearchTermDto: {
      adGroupId: string | null;
      adGroupName: string | null;
      campaignId: string | null;
      campaignName: string | null;
      clicks: string;
      conversions: number;
      conversionsValue: number;
      costMicros: string;
      impressions: string;
      matchType: string | null;
      searchTerm: string | null;
      status: string | null;
    };
    GoogleAdsSearchTermsResponseDto: {
      customerId: string;
      data: components['schemas']["GoogleAdsSearchTermDto"][];
      paging: components['schemas']["GoogleAdsPagingDto"];
    };
    GoogleAdsSitelinkDto: {
      description1?: string;
      description2?: string;
      linkUrl: string;
      text: string;
    };
    GoogleAdsStructuredSnippetDto: {
      header: "Amenities" | "Brands" | "Courses" | "Degree programs" | "Destinations" | "Featured hotels" | "Insurance coverage" | "Models" | "Neighborhoods" | "Service catalog" | "Shows" | "Styles" | "Types";
      values: string[];
    };
    GoogleAnalyticsDateRangeDto: {
      endDate: string;
      name?: string;
      startDate: string;
    };
    GoogleAnalyticsDimensionMetadataDto: {
      apiName: string;
      category?: string;
      customDefinition?: boolean;
      description?: string;
      uiName?: string;
    };
    GoogleAnalyticsMetadataResponseDto: {
      accountId: string;
      dimensions: components['schemas']["GoogleAnalyticsDimensionMetadataDto"][];
      metrics: components['schemas']["GoogleAnalyticsMetricMetadataDto"][];
      propertyId: string;
    };
    GoogleAnalyticsMetricMetadataDto: {
      apiName: string;
      category?: string;
      customDefinition?: boolean;
      description?: string;
      type?: string;
      uiName?: string;
    };
    GoogleAnalyticsMinuteRangeDto: {
      endMinutesAgo?: number;
      name?: string;
      startMinutesAgo?: number;
    };
    GoogleAnalyticsPropertiesResponseDto: {
      properties: components['schemas']["GoogleAnalyticsPropertyDto"][];
    };
    GoogleAnalyticsPropertyDto: {
      accountId: string;
      displayName: string;
      propertyId: string;
    };
    GoogleAnalyticsRealtimeRequestDto: {
      accountId: string;
      dimensionFilter?: Record<string, unknown>;
      dimensions?: string[];
      limit?: number;
      metricFilter?: Record<string, unknown>;
      metrics: string[];
      minuteRanges?: components['schemas']["GoogleAnalyticsMinuteRangeDto"][];
      orderBys?: Record<string, unknown>[];
    };
    GoogleAnalyticsReportRequestDto: {
      accountId: string;
      currencyCode?: string;
      dateRanges?: components['schemas']["GoogleAnalyticsDateRangeDto"][];
      dimensionFilter?: Record<string, unknown>;
      dimensions?: string[];
      keepEmptyRows?: boolean;
      limit?: number;
      metricAggregations?: Array<"TOTAL" | "MAXIMUM" | "MINIMUM">;
      metricFilter?: Record<string, unknown>;
      metrics: string[];
      offset?: number;
      orderBys?: Record<string, unknown>[];
    };
    GoogleAnalyticsReportResponseDto: {
      accountId: string;
      dimensionHeaders: Record<string, unknown>[];
      maximums?: Record<string, unknown>[];
      metadata?: Record<string, unknown>;
      metricHeaders: Record<string, unknown>[];
      minimums?: Record<string, unknown>[];
      propertyId: string;
      propertyQuota?: Record<string, unknown>;
      rowCount: number;
      rows: Record<string, unknown>[];
      totals?: Record<string, unknown>[];
    };
    GoogleAnalyticsSelectPropertyDto: {
      pendingDataToken: string;
      propertyId: string;
      redirect_url?: string;
    };
    GoogleApplyRecommendationsRequestDto: {
      accountId: string;
      adAccountId?: string;
      currency?: string;
      customerId?: string;
      recommendations: components['schemas']["GoogleRecommendationApplyDto"][];
      stage?: boolean;
    };
    GoogleAssetGroupAssetDto: {
      fieldType: string;
      imageUrl?: string;
      policySummary: components['schemas']["GooglePolicySummaryDto"] | null;
      resourceName: string;
      source?: string;
      status: string;
      text?: string;
      youtubeVideoId?: string;
    };
    GoogleAssetGroupAssetsChangedDto: {
      assetGroupId: string;
      linked: number;
      unlinked: number;
      validateOnly: boolean;
    };
    GoogleAssetGroupAssetsRequestDto: {
      accountId?: string;
      adAccountId?: string;
      customerId?: string;
      link?: components['schemas']["GoogleAssetLinkRequestDto"][];
      stage?: boolean;
      unlink?: components['schemas']["GoogleAssetUnlinkRequestDto"][];
      validateOnly?: boolean;
    };
    GoogleAssetGroupCreatedDto: {
      assetGroup: components['schemas']["GoogleAssetGroupReferenceDto"];
    };
    GoogleAssetGroupDetailDto: {
      adStrength: string | null;
      assets: components['schemas']["GoogleAssetGroupAssetDto"][];
      campaignId: string;
      finalMobileUrls: string[];
      finalUrls: string[];
      id: string;
      listingGroupFilters: components['schemas']["GoogleListingGroupFilterDto"][];
      name: string;
      path1: string | null;
      path2: string | null;
      primaryStatus: string | null;
      primaryStatusReasons: string[];
      resourceName: string;
      status: string;
    };
    GoogleAssetGroupDetailResponseDto: {
      assetGroup: components['schemas']["GoogleAssetGroupDetailDto"];
      cachedAt: string | null;
      stale: boolean;
    };
    GoogleAssetGroupDto: {
      adStrength: string | null;
      assets: components['schemas']["GoogleAssetGroupAssetDto"][];
      campaignId: string;
      finalMobileUrls: string[];
      finalUrls: string[];
      id: string;
      name: string;
      path1: string | null;
      path2: string | null;
      primaryStatus: string | null;
      primaryStatusReasons: string[];
      resourceName: string;
      status: string;
    };
    GoogleAssetGroupListDto: {
      assetGroups: components['schemas']["GoogleAssetGroupDto"][];
      cachedAt: string | null;
      stale: boolean;
    };
    GoogleAssetGroupReferenceDto: {
      campaignId: string;
      id: string;
      resourceName: string;
    };
    GoogleAssetGroupRemovedDto: {
      assetGroupId: string;
      removed: boolean;
      validateOnly: boolean;
    };
    GoogleAssetGroupRequestDto: {
      accountId?: string;
      adAccountId?: string;
      assets?: components['schemas']["GoogleAssetLinkRequestDto"][];
      customerId?: string;
      finalMobileUrls?: string[];
      finalUrls: string[];
      listingGroupFilter?: Record<string, unknown>;
      name: string;
      path1?: string;
      path2?: string;
      stage?: boolean;
      status?: "ENABLED" | "PAUSED";
      validateOnly?: boolean;
    };
    GoogleAssetGroupUpdateRequestDto: {
      accountId?: string;
      adAccountId?: string;
      customerId?: string;
      finalMobileUrls?: string[];
      finalUrls?: string[];
      name?: string;
      path1?: string | null;
      path2?: string | null;
      stage?: boolean;
      status?: "ENABLED" | "PAUSED";
      validateOnly?: boolean;
    };
    GoogleAssetGroupUpdatedDto: {
      assetGroupId: string;
      updated: string[];
      validateOnly: boolean;
    };
    GoogleAssetGroupValidatedDto: {
      message: string;
      validateOnly: boolean;
    };
    GoogleAssetLinkRequestDto: {
      asset?: string;
      fieldType: string;
      text?: string;
      youtubeVideoId?: string;
    };
    GoogleAssetUnlinkRequestDto: {
      asset: string;
      fieldType: string;
    };
    GoogleAssetUpdateDto: {
      assetResourceName: string;
      calloutAsset?: components['schemas']["GoogleCalloutFieldsDto"];
      finalUrls?: string[];
      sitelinkAsset?: components['schemas']["GoogleSitelinkFieldsDto"];
      structuredSnippetAsset?: components['schemas']["GoogleSnippetFieldsDto"];
    };
    GoogleAssetsRemovedDto: {
      removed: boolean;
    };
    GoogleAssetsUpdateRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      stage?: boolean;
      updates: components['schemas']["GoogleAssetUpdateDto"][];
    };
    GoogleAssetsUpdatedDto: {
      updated: number;
    };
    GoogleAuthExchangeDto: {
      browserBinding: string;
      code: string;
    };
    GoogleAuthExchangeResponseDto: {
      redirectTo: string;
    };
    GoogleAuthStartDto: {
      browserBindingDigest: string;
      intent?: "login" | "register";
      redirectTo?: string;
    };
    GoogleAuthStartResponseDto: {
      authorizationUrl: string;
    };
    GoogleBidSpecDto: {
      bidAmount?: number;
      bidStrategy?: "LOWEST_COST_WITHOUT_CAP" | "LOWEST_COST_WITH_BID_CAP" | "COST_CAP" | "LOWEST_COST_WITH_MIN_ROAS";
      portfolioBidStrategyId?: string;
      roasAverageFloor?: number;
    };
    GoogleBidStrategyDto: {
      averageCpc: number;
      campaignCount: number;
      clicks: number;
      conversions: number;
      cost: number;
      costPerConversion: number;
      id: string;
      impressions: number;
      name: string;
      status: string;
      targetCpa: number | null;
      targetImpressionShare: components['schemas']["GoogleImpressionShareDto"] | null;
      targetRoas: number | null;
      type: string;
    };
    GoogleBidStrategyListDto: {
      cachedAt: string | null;
      currency: string | null;
      customerId: string;
      stale: boolean;
      strategies: components['schemas']["GoogleBidStrategyDto"][];
    };
    GoogleBidStrategyRequestDto: {
      accountId: string;
      adAccountId?: string;
      currency?: string;
      customerId?: string;
      name: string;
      stage?: boolean;
      targetCpa?: number;
      targetImpressionShare?: components['schemas']["GoogleImpressionShareTargetDto"];
      targetRoas?: number;
      type: "TARGET_CPA" | "TARGET_ROAS" | "MAXIMIZE_CONVERSIONS" | "MAXIMIZE_CONVERSION_VALUE" | "TARGET_IMPRESSION_SHARE";
    };
    GoogleBidStrategyUpdateRequestDto: {
      accountId: string;
      adAccountId?: string;
      currency?: string;
      customerId?: string;
      name?: string;
      stage?: boolean;
      targetCpa?: number;
      targetImpressionShare?: components['schemas']["GoogleImpressionShareTargetDto"];
      targetRoas?: number;
      type?: "TARGET_CPA" | "TARGET_ROAS" | "MAXIMIZE_CONVERSIONS" | "MAXIMIZE_CONVERSION_VALUE" | "TARGET_IMPRESSION_SHARE";
    };
    GoogleBillingDto: {
      accountBudgets: components['schemas']["GoogleAccountBudgetDto"][];
      billingSetups: components['schemas']["GoogleBillingSetupDto"][];
      cachedAt: string | null;
      customerId: string;
      paymentsAccounts?: components['schemas']["GooglePaymentsAccountDto"][];
      pendingBudgetProposals: components['schemas']["GoogleBudgetProposalDto"][];
      stale: boolean;
    };
    GoogleBillingSetupDto: {
      billingSetupId: string;
      endDateTime: string | null;
      paymentsAccountId: string | null;
      startDateTime: string | null;
      status: "PENDING" | "APPROVED_HELD" | "APPROVED" | "CANCELLED" | "UNKNOWN";
    };
    GoogleBudgetProposalDto: {
      accountBudgetProposalId: string;
      billingSetupId: string | null;
    };
    GoogleBusinessAddressVerificationDataDto: {
      address: components['schemas']["GoogleBusinessVerificationPostalAddressDto"];
      business: string;
      expectedDeliveryDaysRegion: number;
    };
    GoogleBusinessCategoriesDto: {
      accountId: string;
      categories: components['schemas']["GoogleBusinessCategoryDto"][];
      nextPageToken?: string;
      success: true;
    };
    GoogleBusinessCategoryDto: {
      displayName: string;
      name: string;
    };
    GoogleBusinessConnectedAccountCompatibilityDto: {
      accountId: string;
      displayName: string;
      isActive: boolean;
      needsLocation?: true;
      platform: "googlebusiness";
      selectedLocationId: string | null;
      selectedLocationName: string | null;
      username: string;
    };
    GoogleBusinessDateRangeDto: {
      endDate: string;
      startDate: string;
    };
    GoogleBusinessEmailVerificationDataDto: {
      domain: string;
      isUserNameEditable: boolean;
      user: string;
    };
    GoogleBusinessFoodMenuCaloriesFactDto: {
      lowerAmount: number;
      unit: "ENERGY_UNIT_UNSPECIFIED" | "CALORIE" | "JOULE";
      upperAmount?: number;
    };
    GoogleBusinessFoodMenuDto: {
      cuisines?: Array<"CUISINE_UNSPECIFIED" | "AMERICAN" | "ASIAN" | "BRAZILIAN" | "BREAK_FAST" | "BRUNCH" | "CHICKEN" | "CHINESE" | "FAMILY" | "FAST_FOOD" | "FRENCH" | "GREEK" | "GERMAN" | "HAMBURGER" | "INDIAN" | "INDONESIAN" | "ITALIAN" | "JAPANESE" | "KOREAN" | "LATIN_AMERICAN" | "MEDITERRANEAN" | "MEXICAN" | "PAKISTANI" | "PIZZA" | "SEAFOOD" | "SPANISH" | "SUSHI" | "THAI" | "TURKISH" | "VEGETARIAN" | "VIETNAMESE" | "OTHER_CUISINE">;
      labels: components['schemas']["GoogleBusinessFoodMenuLabelDto"][];
      sections: components['schemas']["GoogleBusinessFoodMenuSectionDto"][];
      sourceUrl?: string;
    };
    GoogleBusinessFoodMenuIngredientDto: {
      labels: components['schemas']["GoogleBusinessFoodMenuLabelDto"][];
    };
    GoogleBusinessFoodMenuItemAttributesDto: {
      allergen?: Array<"ALLERGEN_UNSPECIFIED" | "DAIRY" | "EGG" | "FISH" | "PEANUT" | "SHELLFISH" | "SOY" | "TREE_NUT" | "WHEAT">;
      dietaryRestriction?: Array<"DIETARY_RESTRICTION_UNSPECIFIED" | "HALAL" | "KOSHER" | "ORGANIC" | "VEGAN" | "VEGETARIAN" | "GLUTEN_FREE" | "DAIRY_FREE">;
      ingredients?: components['schemas']["GoogleBusinessFoodMenuIngredientDto"][];
      mediaKeys?: string[];
      nutritionFacts?: components['schemas']["GoogleBusinessFoodMenuNutritionFactsDto"];
      portionSize?: components['schemas']["GoogleBusinessFoodMenuPortionSizeDto"];
      preparationMethods?: Array<"PREPARATION_METHOD_UNSPECIFIED" | "BAKED" | "BARBECUED" | "BASTED" | "BLANCHED" | "BOILED" | "BRAISED" | "CODDLED" | "FERMENTED" | "FRIED" | "GRILLED" | "KNEADED" | "MARINATED" | "PAN_FRIED" | "PICKLED" | "PRESSURE_COOKED" | "ROASTED" | "SAUTEED" | "SEARED" | "SIMMERED" | "SMOKED" | "STEAMED" | "STEEPED" | "STIR_FRIED" | "OTHER_METHOD">;
      price?: components['schemas']["GoogleBusinessFoodMenuMoneyDto"];
      servesNumPeople?: number;
      spiciness?: "SPICINESS_UNSPECIFIED" | "MILD" | "MEDIUM" | "HOT";
    };
    GoogleBusinessFoodMenuItemDto: {
      attributes: components['schemas']["GoogleBusinessFoodMenuItemAttributesDto"];
      labels: components['schemas']["GoogleBusinessFoodMenuLabelDto"][];
      options?: components['schemas']["GoogleBusinessFoodMenuItemOptionDto"][];
    };
    GoogleBusinessFoodMenuItemOptionDto: {
      attributes: components['schemas']["GoogleBusinessFoodMenuItemAttributesDto"];
      labels: components['schemas']["GoogleBusinessFoodMenuLabelDto"][];
    };
    GoogleBusinessFoodMenuLabelDto: {
      description?: string;
      displayName: string;
      languageCode?: string;
    };
    GoogleBusinessFoodMenuMoneyDto: {
      currencyCode: string;
      nanos?: number;
      units: string;
    };
    GoogleBusinessFoodMenuNutritionFactDto: {
      lowerAmount: number;
      unit: "MASS_UNIT_UNSPECIFIED" | "GRAM" | "MILLIGRAM";
      upperAmount?: number;
    };
    GoogleBusinessFoodMenuNutritionFactsDto: {
      calories?: components['schemas']["GoogleBusinessFoodMenuCaloriesFactDto"];
      cholesterol?: components['schemas']["GoogleBusinessFoodMenuNutritionFactDto"];
      protein?: components['schemas']["GoogleBusinessFoodMenuNutritionFactDto"];
      sodium?: components['schemas']["GoogleBusinessFoodMenuNutritionFactDto"];
      totalCarbohydrate?: components['schemas']["GoogleBusinessFoodMenuNutritionFactDto"];
      totalFat?: components['schemas']["GoogleBusinessFoodMenuNutritionFactDto"];
    };
    GoogleBusinessFoodMenuPortionSizeDto: {
      quantity: number;
      unit: components['schemas']["GoogleBusinessFoodMenuLabelDto"][];
    };
    GoogleBusinessFoodMenuSectionDto: {
      items: components['schemas']["GoogleBusinessFoodMenuItemDto"][];
      labels: components['schemas']["GoogleBusinessFoodMenuLabelDto"][];
    };
    GoogleBusinessFoodMenusResponseDto: {
      accountId: string;
      locationId: string;
      menus: components['schemas']["GoogleBusinessFoodMenuDto"][];
      name: string;
      success: true;
    };
    GoogleBusinessFoodMenusUpdateInputDto: {
      menus: components['schemas']["GoogleBusinessFoodMenuDto"][];
      updateMask?: "menus";
    };
    GoogleBusinessLocationCategoriesDto: {
      additionalCategories?: components['schemas']["GoogleBusinessLocationCategoryDto"][];
      primaryCategory: components['schemas']["GoogleBusinessLocationCategoryDto"];
    };
    GoogleBusinessLocationCategoryDto: {
      displayName?: string;
      moreHoursTypes?: components['schemas']["GoogleBusinessLocationMoreHoursTypeDto"][];
      name: string;
      serviceTypes?: components['schemas']["GoogleBusinessLocationServiceTypeDto"][];
    };
    GoogleBusinessLocationCategoryReferenceDto: {
      name: string;
    };
    GoogleBusinessLocationCompatibilityDto: {
      accountId: string;
      id: string;
      name: string;
    };
    GoogleBusinessLocationDateDto: {
      day?: number;
      month?: number;
      year?: number;
    };
    GoogleBusinessLocationDetailsResponseDto: {
      accountId: string;
      categories?: components['schemas']["GoogleBusinessLocationCategoriesDto"];
      location: components['schemas']["GoogleBusinessLocationSummaryDto"];
      locationId: string;
      metadata?: components['schemas']["GoogleBusinessLocationMetadataDto"];
      moreHours?: components['schemas']["GoogleBusinessLocationMoreHoursDto"][];
      name?: string;
      openInfo?: components['schemas']["GoogleBusinessLocationOpenInfoDto"];
      phoneNumbers?: components['schemas']["GoogleBusinessLocationPhoneNumbersDto"];
      profile?: components['schemas']["GoogleBusinessLocationProfileDto"];
      regularHours?: components['schemas']["GoogleBusinessLocationHoursDto"];
      serviceArea?: components['schemas']["GoogleBusinessLocationServiceAreaDto"];
      serviceItems?: components['schemas']["GoogleBusinessLocationServiceItemDto"][];
      specialHours?: components['schemas']["GoogleBusinessLocationSpecialHoursDto"];
      storefrontAddress?: components['schemas']["GoogleBusinessLocationPostalAddressDto"];
      success: true;
      title: string;
      websiteUri?: string;
    };
    GoogleBusinessLocationFreeFormServiceItemDto: {
      category: string;
      label: components['schemas']["GoogleBusinessLocationServiceLabelDto"];
    };
    GoogleBusinessLocationHoursDto: {
      periods: components['schemas']["GoogleBusinessLocationPeriodDto"][];
    };
    GoogleBusinessLocationMatchDto: {
      location: Record<string, unknown>;
      name: string;
      requestAdminRightsUri?: string;
    };
    GoogleBusinessLocationMatchesDto: {
      accountId: string;
      googleLocations: components['schemas']["GoogleBusinessLocationMatchDto"][];
      success: true;
    };
    GoogleBusinessLocationMetadataDto: {
      canDelete?: boolean;
      canHaveBusinessCalls?: boolean;
      canHaveFoodMenus?: boolean;
      canModifyServiceList?: boolean;
      canOperateHealthData?: boolean;
      canOperateLocalPost?: boolean;
      canOperateLodgingData?: boolean;
      duplicateLocation?: string;
      hasGoogleUpdated?: boolean;
      hasPendingEdits?: boolean;
      hasVoiceOfMerchant?: boolean;
      mapsUri?: string;
      newReviewUri?: string;
      placeId?: string;
    };
    GoogleBusinessLocationMoneyDto: {
      currencyCode?: string;
      nanos?: number;
      units?: string;
    };
    GoogleBusinessLocationMoreHoursDto: {
      hoursTypeId: string;
      periods: components['schemas']["GoogleBusinessLocationPeriodDto"][];
    };
    GoogleBusinessLocationMoreHoursTypeDto: {
      displayName: string;
      hoursTypeId: string;
      localizedDisplayName: string;
    };
    GoogleBusinessLocationOpenInfoDto: {
      canReopen?: boolean;
      openingDate?: components['schemas']["GoogleBusinessLocationDateDto"];
      status: "OPEN_FOR_BUSINESS_UNSPECIFIED" | "OPEN" | "CLOSED_PERMANENTLY" | "CLOSED_TEMPORARILY";
    };
    GoogleBusinessLocationPatchCategoriesDto: {
      additionalCategories?: components['schemas']["GoogleBusinessLocationCategoryReferenceDto"][];
      primaryCategory: components['schemas']["GoogleBusinessLocationCategoryReferenceDto"];
    };
    GoogleBusinessLocationPeriodDto: {
      closeDay: "DAY_OF_WEEK_UNSPECIFIED" | "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      closeTime: string;
      openDay: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      openTime: string;
    };
    GoogleBusinessLocationPhoneNumbersDto: {
      additionalPhones?: string[];
      primaryPhone: string;
    };
    GoogleBusinessLocationPlaceInfoDto: {
      placeId: string;
      placeName: string;
    };
    GoogleBusinessLocationPlacesDto: {
      placeInfos: components['schemas']["GoogleBusinessLocationPlaceInfoDto"][];
    };
    GoogleBusinessLocationPostalAddressDto: {
      addressLines?: string[];
      administrativeArea?: string;
      languageCode?: string;
      locality?: string;
      organization?: string;
      postalCode?: string;
      recipients?: string[];
      regionCode: string;
      revision?: 0;
      sortingCode?: string;
      sublocality?: string;
    };
    GoogleBusinessLocationProfileDto: {
      description: string;
    };
    GoogleBusinessLocationServiceAreaDto: {
      businessType: "BUSINESS_TYPE_UNSPECIFIED" | "CUSTOMER_LOCATION_ONLY" | "CUSTOMER_AND_BUSINESS_LOCATION";
      places?: components['schemas']["GoogleBusinessLocationPlacesDto"];
      regionCode?: string;
    };
    GoogleBusinessLocationServiceItemDto: {
      freeFormServiceItem?: components['schemas']["GoogleBusinessLocationFreeFormServiceItemDto"];
      price?: components['schemas']["GoogleBusinessLocationMoneyDto"];
      structuredServiceItem?: components['schemas']["GoogleBusinessLocationStructuredServiceItemDto"];
    };
    GoogleBusinessLocationServiceLabelDto: {
      description?: string;
      displayName: string;
      languageCode?: string;
    };
    GoogleBusinessLocationServiceTypeDto: {
      displayName: string;
      serviceTypeId: string;
    };
    GoogleBusinessLocationSpecialHourPeriodDto: {
      closeTime?: string;
      closed?: boolean;
      endDate?: components['schemas']["GoogleBusinessLocationDateDto"];
      openTime?: string;
      startDate: components['schemas']["GoogleBusinessLocationDateDto"];
    };
    GoogleBusinessLocationSpecialHoursDto: {
      specialHourPeriods: components['schemas']["GoogleBusinessLocationSpecialHourPeriodDto"][];
    };
    GoogleBusinessLocationStructuredServiceItemDto: {
      description?: string;
      serviceTypeId: string;
    };
    GoogleBusinessLocationSummaryDto: {
      isVerified: boolean;
      mapsUri: string | null;
      name: string | null;
      placeId: string | null;
      reviewUrl: string | null;
    };
    GoogleBusinessLocationUpdateInputDto: {
      categories?: components['schemas']["GoogleBusinessLocationPatchCategoriesDto"];
      phoneNumbers?: components['schemas']["GoogleBusinessLocationPhoneNumbersDto"];
      profile?: components['schemas']["GoogleBusinessLocationProfileDto"];
      regularHours?: components['schemas']["GoogleBusinessLocationHoursDto"];
      serviceItems?: components['schemas']["GoogleBusinessLocationServiceItemDto"][];
      specialHours?: components['schemas']["GoogleBusinessLocationSpecialHoursDto"];
      updateMask: string;
      websiteUri?: string;
    };
    GoogleBusinessLocationUpdateResponseDto: {
      accountId: string;
      locationId: string;
      success: true;
    };
    GoogleBusinessLocationsCompatibilityResponseDto: {
      hasMore: boolean;
      locations: components['schemas']["GoogleBusinessLocationCompatibilityDto"][];
    };
    GoogleBusinessLocationsResponseDto: {
      cached: boolean;
      hasMore: boolean;
      locations: components['schemas']["GmbLocationSummaryDto"][];
      selectedLocationId: string | null;
    };
    GoogleBusinessMonthRangeDto: {
      endMonth: string;
      startMonth: string;
    };
    GoogleBusinessPerformanceDto: {
      accountId: string;
      dataDelay: "Data may be delayed 2-3 days";
      dateRange: components['schemas']["GoogleBusinessDateRangeDto"];
      metrics: components['schemas']["GoogleBusinessPerformanceMetricDto"][];
      platform: "google_business";
    };
    GoogleBusinessPerformanceMetricDto: {
      metric: "BUSINESS_IMPRESSIONS_DESKTOP_MAPS" | "BUSINESS_IMPRESSIONS_DESKTOP_SEARCH" | "BUSINESS_IMPRESSIONS_MOBILE_MAPS" | "BUSINESS_IMPRESSIONS_MOBILE_SEARCH" | "BUSINESS_CONVERSATIONS" | "BUSINESS_DIRECTION_REQUESTS" | "CALL_CLICKS" | "WEBSITE_CLICKS" | "BUSINESS_BOOKINGS" | "BUSINESS_FOOD_ORDERS" | "BUSINESS_FOOD_MENU_CLICKS" | "MESSAGING_CLICKS";
      total: string;
      values: components['schemas']["GoogleBusinessPerformancePointDto"][];
    };
    GoogleBusinessPerformancePointDto: {
      date: string;
      value: string;
    };
    GoogleBusinessPostDto: {
      createTime: string | null;
      hasCallToAction: boolean;
      hasEvent: boolean;
      hasOffer: boolean;
      id: string;
      languageCode: string | null;
      mediaCount: number;
      recurring: boolean;
      scheduledTime: string | null;
      state: "LOCAL_POST_STATE_UNSPECIFIED" | "REJECTED" | "LIVE" | "PROCESSING" | "SCHEDULED" | "RECURRING";
      text: string;
      topicType: "STANDARD" | "EVENT" | "OFFER" | "ALERT";
      updateTime: string | null;
      url: string | null;
    };
    GoogleBusinessPostPageDto: {
      hasMore: boolean;
      nextCursor: string | null;
      posts: components['schemas']["GoogleBusinessPostDto"][];
    };
    GoogleBusinessReviewDto: {
      comment: string | null;
      createTime: string;
      id: string;
      media: components['schemas']["GoogleBusinessReviewMediaItemDto"][];
      rating: number;
      reply: components['schemas']["GoogleBusinessReviewReplyDto"] | null;
      replyUrl: string | null;
      reviewer: components['schemas']["GoogleBusinessReviewerDto"];
      starRating: "STAR_RATING_UNSPECIFIED" | "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE";
      updateTime: string;
    };
    GoogleBusinessReviewMediaItemDto: {
      thumbnailLabel: string | null;
      thumbnailUrl: string;
      videoUrl: string | null;
    };
    GoogleBusinessReviewPageDto: {
      averageRating: number;
      hasMore: boolean;
      nextCursor: string | null;
      reviews: components['schemas']["GoogleBusinessReviewDto"][];
      totalReviewCount: number;
    };
    GoogleBusinessReviewReplyDeleteDto: {
      deleted: true;
      reviewId: string;
    };
    GoogleBusinessReviewReplyDto: {
      comment: string;
      policyViolation: string | null;
      state: "REVIEW_REPLY_STATE_UNSPECIFIED" | "PENDING" | "REJECTED" | "APPROVED" | null;
      updateTime: string | null;
    };
    GoogleBusinessReviewReplyInputDto: {
      comment: string;
    };
    GoogleBusinessReviewerDto: {
      anonymous: boolean;
      displayName: string | null;
      profilePhotoUrl: string | null;
    };
    GoogleBusinessSearchKeywordDto: {
      impressions: components['schemas']["GoogleBusinessSearchKeywordImpressionsDto"];
      keyword: string;
    };
    GoogleBusinessSearchKeywordImpressionsDto: {
      kind: "exact" | "below_threshold";
      threshold: string | null;
      value: string | null;
    };
    GoogleBusinessSearchKeywordPageDto: {
      accountId: string;
      hasMore: boolean;
      keywords: components['schemas']["GoogleBusinessSearchKeywordDto"][];
      monthRange: components['schemas']["GoogleBusinessMonthRangeDto"];
      nextCursor: string | null;
      note: "Google may suppress exact counts below its privacy threshold";
      platform: "google_business";
    };
    GoogleBusinessSelectLocationCompatibilityDto: {
      accountId?: string;
      locationId?: string;
      pendingDataToken: string;
      profileId: string;
      redirect_url?: string;
    };
    GoogleBusinessSelectLocationCompatibilityResponseDto: {
      account: components['schemas']["GoogleBusinessConnectedAccountCompatibilityDto"];
      message: string;
      redirect_url?: string;
    };
    GoogleBusinessServiceBusinessContextDto: {
      address?: components['schemas']["GoogleBusinessVerificationPostalAddressDto"];
    };
    GoogleBusinessVerificationCompleteInputDto: {
      pin: string;
    };
    GoogleBusinessVerificationDto: {
      createTime: string;
      method?: "VERIFICATION_METHOD_UNSPECIFIED" | "ADDRESS" | "EMAIL" | "PHONE_CALL" | "SMS" | "AUTO" | "VETTED_PARTNER" | "TRUSTED_PARTNER";
      name: string;
      state: "PENDING" | "COMPLETED" | "FAILED";
    };
    GoogleBusinessVerificationMailerContactDto: {
      mailerContactName?: string;
      name?: string;
    };
    GoogleBusinessVerificationMutationResponseDto: {
      accountId: string;
      locationId: string;
      success: true;
      verification: components['schemas']["GoogleBusinessVerificationDto"];
    };
    GoogleBusinessVerificationOptionDto: {
      addressData?: components['schemas']["GoogleBusinessAddressVerificationDataDto"];
      announcement?: string;
      emailData?: components['schemas']["GoogleBusinessEmailVerificationDataDto"];
      phoneNumber?: string;
      verificationMethod: "VERIFICATION_METHOD_UNSPECIFIED" | "ADDRESS" | "EMAIL" | "PHONE_CALL" | "SMS" | "AUTO" | "VETTED_PARTNER" | "TRUSTED_PARTNER";
    };
    GoogleBusinessVerificationOptionsInputDto: {
      context?: components['schemas']["GoogleBusinessServiceBusinessContextDto"];
      languageCode: string;
    };
    GoogleBusinessVerificationOptionsResponseDto: {
      accountId: string;
      locationId: string;
      options: components['schemas']["GoogleBusinessVerificationOptionDto"][];
      success: true;
    };
    GoogleBusinessVerificationPostalAddressDto: {
      addressLines?: string[];
      administrativeArea?: string;
      languageCode?: string;
      locality?: string;
      organization?: string;
      postalCode?: string;
      recipients?: string[];
      regionCode: string;
      revision?: number;
      sortingCode?: string;
      sublocality?: string;
    };
    GoogleBusinessVerificationStartInputDto: {
      context?: components['schemas']["GoogleBusinessServiceBusinessContextDto"];
      emailAddress?: string;
      languageCode?: string;
      mailerContact?: components['schemas']["GoogleBusinessVerificationMailerContactDto"];
      method: "VERIFICATION_METHOD_UNSPECIFIED" | "ADDRESS" | "EMAIL" | "PHONE_CALL" | "SMS" | "AUTO" | "VETTED_PARTNER" | "TRUSTED_PARTNER";
      phoneNumber?: string;
    };
    GoogleBusinessVerificationVerifyStateDto: {
      hasPendingVerification: boolean;
    };
    GoogleBusinessVerificationsResponseDto: {
      accountId: string;
      locationId: string;
      success: true;
      verifications: components['schemas']["GoogleBusinessVerificationDto"][];
      voiceOfMerchantState: components['schemas']["GoogleBusinessVoiceOfMerchantStateDto"];
    };
    GoogleBusinessVoiceOfMerchantStateDto: {
      hasBusinessAuthority: boolean;
      hasVoiceOfMerchant: boolean;
      recommendedAction?: "wait_for_voice_of_merchant" | "verify" | "resolve_ownership_conflict" | "comply_with_guidelines";
      verify?: components['schemas']["GoogleBusinessVerificationVerifyStateDto"];
    };
    GoogleCallAssetDto: {
      adSchedule?: components['schemas']["GoogleCallAssetScheduleWindowDto"][];
      conversionAction?: string;
      conversionReportingState?: "USE_ACCOUNT_LEVEL_CALL_CONVERSION_ACTION" | "USE_RESOURCE_LEVEL_CALL_CONVERSION_ACTION" | "DISABLED";
      countryCode: string;
      phoneNumber: string;
    };
    GoogleCallAssetScheduleWindowDto: {
      dayOfWeek: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      endHour: number;
      endMinute?: 0 | 15 | 30 | 45;
      startHour: number;
      startMinute?: 0 | 15 | 30 | 45;
    };
    GoogleCallAssetUpdateDto: {
      assetResourceName: string;
      callAsset: components['schemas']["GoogleCallAssetDto"];
    };
    GoogleCalloutFieldsDto: {
      calloutText: string;
    };
    GoogleCalloutUpdateDto: {
      assetResourceName: string;
      calloutAsset: components['schemas']["GoogleCalloutFieldsDto"];
    };
    GoogleCampaignAssetListDto: {
      cachedAt: string | null;
      callouts: components['schemas']["GoogleLinkedCalloutDto"][];
      campaignId: string;
      images: components['schemas']["GoogleLinkedImageDto"][];
      sitelinks: components['schemas']["GoogleLinkedSitelinkDto"][];
      stale: boolean;
      structuredSnippets: components['schemas']["GoogleLinkedSnippetDto"][];
    };
    GoogleCampaignBiddingDto: {
      bidSpec: components['schemas']["GoogleBidSpecDto"] | null;
      biddingStrategyType: string;
      cachedAt: string | null;
      campaignId: string;
      channel: string;
      portfolio: components['schemas']["GooglePortfolioDto"] | null;
      stale: boolean;
    };
    GoogleCampaignConversionGoalsDto: {
      cachedAt: string | null;
      campaignId: string;
      customConversionGoalId: string | null;
      customerId: string;
      goalConfigLevel: string;
      goals: components['schemas']["GoogleConversionGoalDto"][];
      stale: boolean;
    };
    GoogleCampaignGoalsRequestDto: {
      accountId?: string;
      adAccountId?: string;
      customConversionGoalId?: string | null;
      customerId?: string;
      goalConfigLevel?: "CUSTOMER" | "CAMPAIGN";
      goals?: components['schemas']["GoogleGoalChangeDto"][];
      stage?: boolean;
    };
    GoogleCampaignNegativeListsDto: {
      cachedAt: string | null;
      customerId: string;
      lists: components['schemas']["GoogleSharedNegativeListDto"][];
      stale: boolean;
    };
    GoogleCampaignTargetingDto: {
      cachedAt: string | null;
      devices: components['schemas']["GoogleTargetDeviceDto"][];
      excludedLocations: components['schemas']["GoogleTargetLocationDto"][];
      excludedLocationsEditable: boolean;
      excludedUserLists?: string[];
      languages: components['schemas']["GoogleTargetLanguageDto"][];
      locationTargetingType: "presence" | "presence_or_interest" | null;
      locations: components['schemas']["GoogleTargetLocationDto"][];
      stale: boolean;
    };
    GoogleConversionActionChangesDto: {
      alwaysUseDefaultValue?: boolean;
      category?: string;
      clickThroughLookbackWindowDays?: number;
      countingType?: string;
      defaultCurrency?: string;
      defaultValue?: number;
      id: string;
      name?: string;
      primaryForGoal?: boolean;
      status?: string;
      viewThroughLookbackWindowDays?: number;
    };
    GoogleConversionActionCreatedDto: {
      action: components['schemas']["GoogleConversionActionDto"];
    };
    GoogleConversionActionDto: {
      alwaysUseDefaultValue?: boolean;
      category: string;
      clickThroughLookbackWindowDays?: number;
      countingType?: string;
      defaultCurrency?: string;
      defaultValue?: number;
      id: string;
      name: string;
      origin?: string;
      primaryForGoal?: boolean;
      status: string;
      tagSnippets: components['schemas']["GoogleTagSnippetDto"][];
      type: string;
      viewThroughLookbackWindowDays?: number;
    };
    GoogleConversionActionListDto: {
      actions: components['schemas']["GoogleConversionActionDto"][];
      cachedAt: string | null;
      customerId: string;
      stale: boolean;
    };
    GoogleConversionActionRequestDto: {
      accountId: string;
      adAccountId?: string;
      alwaysUseDefaultValue?: boolean;
      category?: "DEFAULT" | "PAGE_VIEW" | "PURCHASE" | "SIGNUP" | "DOWNLOAD" | "ADD_TO_CART" | "BEGIN_CHECKOUT" | "SUBSCRIBE_PAID" | "PHONE_CALL_LEAD" | "IMPORTED_LEAD" | "SUBMIT_LEAD_FORM" | "BOOK_APPOINTMENT" | "REQUEST_QUOTE" | "GET_DIRECTIONS" | "OUTBOUND_CLICK" | "CONTACT" | "ENGAGEMENT" | "STORE_VISIT" | "STORE_SALE" | "QUALIFIED_LEAD" | "CONVERTED_LEAD";
      clickThroughLookbackWindowDays?: number;
      countingType?: "ONE_PER_CLICK" | "MANY_PER_CLICK";
      customerId?: string;
      defaultCurrency?: string;
      defaultValue?: number;
      name: string;
      primaryForGoal?: boolean;
      stage?: boolean;
      type: "WEBPAGE" | "UPLOAD_CLICKS";
      viewThroughLookbackWindowDays?: number;
    };
    GoogleConversionActionUpdateRequestDto: {
      accountId: string;
      adAccountId?: string;
      alwaysUseDefaultValue?: boolean;
      category?: "DEFAULT" | "PAGE_VIEW" | "PURCHASE" | "SIGNUP" | "DOWNLOAD" | "ADD_TO_CART" | "BEGIN_CHECKOUT" | "SUBSCRIBE_PAID" | "PHONE_CALL_LEAD" | "IMPORTED_LEAD" | "SUBMIT_LEAD_FORM" | "BOOK_APPOINTMENT" | "REQUEST_QUOTE" | "GET_DIRECTIONS" | "OUTBOUND_CLICK" | "CONTACT" | "ENGAGEMENT" | "STORE_VISIT" | "STORE_SALE" | "QUALIFIED_LEAD" | "CONVERTED_LEAD";
      clickThroughLookbackWindowDays?: number;
      countingType?: "ONE_PER_CLICK" | "MANY_PER_CLICK";
      customerId?: string;
      defaultCurrency?: string;
      defaultValue?: number;
      name?: string;
      primaryForGoal?: boolean;
      stage?: boolean;
      status?: "ENABLED" | "REMOVED";
      viewThroughLookbackWindowDays?: number;
    };
    GoogleConversionActionUpdatedDto: {
      action: components['schemas']["GoogleConversionActionChangesDto"];
      customerId: string;
    };
    GoogleConversionGoalDto: {
      biddable: boolean;
      category: string;
      origin: string;
      resourceName: string;
    };
    GoogleCreatedCallAssetDto: {
      adSchedule?: components['schemas']["GoogleCallAssetScheduleWindowDto"][];
      assetId: string;
      conversionAction?: string;
      conversionReportingState?: "USE_ACCOUNT_LEVEL_CALL_CONVERSION_ACTION" | "USE_RESOURCE_LEVEL_CALL_CONVERSION_ACTION" | "DISABLED";
      countryCode: string;
      phoneNumber: string;
    };
    GoogleCreatedCalloutDto: {
      assetId: string;
      text: string;
    };
    GoogleCreatedSitelinkDto: {
      assetId: string;
      description1?: string;
      description2?: string;
      linkUrl: string;
      text: string;
    };
    GoogleCreatedSnippetDto: {
      assetId: string;
      header: "Amenities" | "Brands" | "Courses" | "Degree programs" | "Destinations" | "Featured hotels" | "Insurance coverage" | "Models" | "Neighborhoods" | "Service catalog" | "Shows" | "Styles" | "Types";
      values: string[];
    };
    GoogleCustomGoalCreatedDto: {
      customerId: string;
      id: string;
      resourceName: string;
    };
    GoogleCustomGoalDto: {
      conversionActionIds: string[];
      id: string;
      name: string;
      resourceName: string;
      status: string;
    };
    GoogleCustomGoalListDto: {
      cachedAt: string | null;
      customerId: string;
      goals: components['schemas']["GoogleCustomGoalDto"][];
      stale: boolean;
    };
    GoogleCustomGoalRemovedDto: {
      customerId: string;
      goalId: string;
      removed: boolean;
    };
    GoogleCustomGoalRequestDto: {
      accountId: string;
      adAccountId?: string;
      conversionActionIds: string[];
      customerId?: string;
      name: string;
      stage?: boolean;
    };
    GoogleCustomGoalUpdateRequestDto: {
      accountId: string;
      adAccountId?: string;
      conversionActionIds?: string[];
      customerId?: string;
      name?: string;
      stage?: boolean;
    };
    GoogleCustomGoalUpdatedDto: {
      customerId: string;
      goal: components['schemas']["GoogleCustomGoalDto"];
    };
    GoogleDayPerformanceDto: {
      clicks: number;
      conversions: number;
      cost: number;
      dayOfWeek: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      impressions: number;
    };
    GoogleDirectCustomerDto: {
      customerId: string;
      manager: boolean;
      pendingInvitations: components['schemas']["GoogleManagerInvitationDto"][];
    };
    GoogleDismissRecommendationsRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      resourceNames: string[];
      stage?: boolean;
    };
    GoogleGoalActionDto: {
      id: string;
      name: string;
      primaryForGoal?: boolean;
      status: string;
    };
    GoogleGoalChangeDto: {
      biddable: boolean;
      category: string;
      origin: string;
    };
    GoogleHierarchyDto: {
      accountId: string;
      cachedAt: string | null;
      directCustomers: components['schemas']["GoogleDirectCustomerDto"][];
      roots: components['schemas']["GoogleTreeRootDto"][];
      stale: boolean;
      truncated: boolean;
      unavailable: components['schemas']["GoogleUnavailableCustomerDto"][];
    };
    GoogleHourPerformanceDto: {
      clicks: number;
      conversions: number;
      cost: number;
      hour: number;
      impressions: number;
    };
    GoogleImpressionShareDto: {
      location: string;
      maxCpc: number;
      percent: number;
    };
    GoogleImpressionShareTargetDto: {
      location: "ANYWHERE_ON_PAGE" | "TOP_OF_PAGE" | "ABSOLUTE_TOP_OF_PAGE";
      maxCpc: number;
      percent: number;
    };
    GoogleInvitationApprovalDto: {
      accessRole: "ADMIN" | "STANDARD" | "READ_ONLY" | "EMAIL_ONLY" | "UNKNOWN";
      createdAt: string | null;
      emailAddress: string | null;
      multiPartyAuthReviewId: string;
      requestUserEmail: string | null;
    };
    GoogleInvitationApprovalListDto: {
      approvals: components['schemas']["GoogleInvitationApprovalDto"][];
      cachedAt: string | null;
      customerId: string;
      stale: boolean;
    };
    GoogleInvitationApprovalWithdrawnDto: {
      customerId: string;
      multiPartyAuthReviewId: string;
      status: "REVOKED";
    };
    GoogleKeywordQualityDto: {
      adRelevance: string | null;
      expectedCtr: string | null;
      landingPageExperience: string | null;
      score: number | null;
    };
    GoogleKeywordRemovedDto: {
      adSetId: string;
      campaignId: string;
      keywordId: string;
      platformCriterionId: string;
      removed: boolean;
      resourceName: string;
    };
    GoogleKeywordUpdateRequestDto: {
      accountId?: string;
      adAccountId?: string;
      cpcBid?: number;
      customerId?: string;
      stage?: boolean;
      status?: "active" | "paused";
    };
    GoogleKeywordUpdatedDto: {
      keyword: components['schemas']["GoogleManagedKeywordDto"];
    };
    GoogleKeywordsAddedDto: {
      keywords: components['schemas']["GoogleManagedKeywordDto"][];
    };
    GoogleKeywordsRequestDto: {
      accountId: string;
      adAccountId?: string;
      adSetId: string;
      customerId?: string;
      keywords: Array<string | {
        matchType?: "exact" | "phrase" | "broad";
        text: string;
      }>;
      negative?: boolean;
      stage?: boolean;
    };
    GoogleLabelAttachedDto: {
      attached: number;
      customerId: string;
      labelId: string;
      unchanged: number;
    };
    GoogleLabelCreatedDto: {
      customerId: string;
      id: string;
      resourceName: string;
    };
    GoogleLabelDetachedDto: {
      customerId: string;
      detached: number;
      labelId: string;
      unchanged: number;
    };
    GoogleLabelDto: {
      backgroundColor: string | null;
      description: string | null;
      id: string;
      name: string;
      resourceName: string;
      status: "ENABLED" | "REMOVED" | "UNKNOWN";
    };
    GoogleLabelRemovedDto: {
      customerId: string;
      labelId: string;
      removed: boolean;
    };
    GoogleLabelRequestDto: {
      accountId: string;
      adAccountId?: string;
      backgroundColor?: string;
      customerId?: string;
      description?: string;
      name: string;
      stage?: boolean;
    };
    GoogleLabelTargetsRequestDto: {
      accountId: string;
      adAccountId?: string;
      adIds?: string[];
      adSetIds?: string[];
      campaignIds?: string[];
      customerId?: string;
      keywordIds?: string[];
      stage?: boolean;
    };
    GoogleLabelUpdateRequestDto: {
      accountId: string;
      adAccountId?: string;
      backgroundColor?: string;
      customerId?: string;
      description?: string;
      name?: string;
      stage?: boolean;
    };
    GoogleLabelUpdatedDto: {
      customerId: string;
      label: components['schemas']["GoogleLabelDto"];
    };
    GoogleLinkedCalloutDto: {
      adGroupAssetResourceName?: string;
      assetResourceName: string;
      calloutText: string;
      campaignAssetResourceName?: string;
    };
    GoogleLinkedImageDto: {
      adGroupAssetResourceName?: string;
      assetResourceName: string;
      campaignAssetResourceName?: string;
      height: number;
      imageUrl: string;
      width: number;
    };
    GoogleLinkedSitelinkDto: {
      adGroupAssetResourceName?: string;
      assetResourceName: string;
      campaignAssetResourceName?: string;
      description1?: string;
      description2?: string;
      linkUrl: string;
      text: string;
    };
    GoogleLinkedSnippetDto: {
      adGroupAssetResourceName?: string;
      assetResourceName: string;
      campaignAssetResourceName?: string;
      header: string;
      values: string[];
    };
    GoogleListingGroupFilterDto: {
      dimension: Record<string, unknown> | null;
      id: string;
      listingSource: string;
      parentResourceName: string | null;
      resourceName: string;
      type: string;
    };
    GoogleListingTreeReplacedDto: {
      assetGroupId: string;
      created: number;
      removed: number;
      validateOnly: boolean;
    };
    GoogleListingTreeRequestDto: {
      accountId?: string;
      adAccountId?: string;
      customerId?: string;
      stage?: boolean;
      tree: Record<string, unknown>;
      validateOnly?: boolean;
    };
    GoogleManagedKeywordDto: {
      accountId: string;
      adAccountId: string;
      adSetId: string;
      adSetName: string | null;
      adSetStatus: string | null;
      campaignId: string;
      campaignName: string | null;
      campaignStatus: string | null;
      cpcBid: number | null;
      id: string;
      keyword: string;
      matchType: "exact" | "phrase" | "broad" | "unknown";
      metrics: Record<string, unknown> | null;
      negative: boolean;
      platform: "google";
      platformCriterionId: string;
      profileId: string;
      quality: components['schemas']["GoogleKeywordQualityDto"];
      qualityScore: number | null;
      resourceName: string;
      status: "active" | "paused";
      syncedAt: string | null;
    };
    GoogleManagerInvitationDto: {
      managerCustomerId: string;
      managerLinkId: string;
    };
    GoogleManagerInviteRequestDto: {
      accountId: string;
      clientCustomerId: string;
      managerCustomerId: string;
      validateOnly?: boolean;
    };
    GoogleManagerLinkChangedDto: {
      clientCustomerId: string;
      managerCustomerId: string;
      managerLinkId: string | null;
      status: "PENDING" | "ACTIVE" | "REFUSED" | "CANCELED" | "INACTIVE";
      validateOnly: boolean;
    };
    GoogleManagerLinkDto: {
      managerCustomerId: string;
      managerLinkId: string;
      status: "ACTIVE" | "PENDING";
    };
    GoogleManagerLinkUpdateRequestDto: {
      accountId: string;
      action: "accept" | "decline" | "cancel" | "unlink";
      clientCustomerId: string;
      managerCustomerId: string;
      managerLinkId: string;
      validateOnly?: boolean;
    };
    GoogleNegativeKeywordChangeDto: {
      created: number;
      keywords: components['schemas']["GoogleNegativeKeywordDto"][];
      removed: number;
    };
    GoogleNegativeKeywordDto: {
      criterionId: string;
      matchType: "exact" | "phrase" | "broad";
      text: string;
    };
    GoogleNegativeKeywordEditRequestDto: {
      accountId?: string;
      adAccountId?: string;
      add?: Array<string | {
        matchType?: "exact" | "phrase" | "broad";
        text: string;
      }>;
      customerId?: string;
      platform?: "google";
      remove?: Array<string | {
        matchType?: "exact" | "phrase" | "broad";
        text: string;
      }>;
      stage?: boolean;
    };
    GoogleNegativeKeywordListDto: {
      cachedAt: string | null;
      keywords: components['schemas']["GoogleNegativeKeywordDto"][];
      stale: boolean;
    };
    GoogleNegativeKeywordsRequestDto: {
      accountId?: string;
      adAccountId?: string;
      customerId?: string;
      keywords: Array<string | {
        matchType?: "exact" | "phrase" | "broad";
        text: string;
      }>;
      platform?: "google";
      stage?: boolean;
    };
    GoogleNegativeListChangeDto: {
      created: number;
      customerId: string;
      removed: number;
    };
    GoogleNegativeListCreatedDto: {
      created: number;
      customerId: string;
      id: string;
      resourceName: string;
    };
    GoogleNegativeListDetailDto: {
      id: string;
      keywords: components['schemas']["GoogleNegativeKeywordDto"][];
      memberCount: number;
      name: string;
      referenceCount: number;
      resourceName: string;
    };
    GoogleNegativeListDetailResponseDto: {
      cachedAt: string | null;
      customerId: string;
      list: components['schemas']["GoogleNegativeListDetailDto"];
      stale: boolean;
    };
    GoogleNegativeListEditKeywordsRequestDto: {
      accountId: string;
      adAccountId?: string;
      add?: Array<string | {
        matchType?: "exact" | "phrase" | "broad";
        text: string;
      }>;
      customerId?: string;
      platform?: "google";
      remove?: Array<string | {
        matchType?: "exact" | "phrase" | "broad";
        text: string;
      }>;
      stage?: boolean;
    };
    GoogleNegativeListEditRequestDto: {
      accountId?: string;
      adAccountId?: string;
      add?: string[];
      customerId?: string;
      platform?: "google";
      remove?: string[];
      stage?: boolean;
    };
    GoogleNegativeListKeywordsChangedDto: {
      created: number;
      customerId: string;
      removed: number;
    };
    GoogleNegativeListKeywordsRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      keywords: Array<string | {
        matchType?: "exact" | "phrase" | "broad";
        text: string;
      }>;
      platform?: "google";
      stage?: boolean;
    };
    GoogleNegativeListLibraryDto: {
      cachedAt: string | null;
      customerId: string;
      lists: components['schemas']["GoogleSharedNegativeListDto"][];
      stale: boolean;
    };
    GoogleNegativeListRenameRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      name: string;
      platform?: "google";
      stage?: boolean;
    };
    GoogleNegativeListRequestDto: {
      accountId: string;
      adAccountId?: string;
      customerId?: string;
      keywords?: Array<string | {
        matchType?: "exact" | "phrase" | "broad";
        text: string;
      }>;
      name: string;
      platform?: "google";
      stage?: boolean;
    };
    GoogleNegativeListUpdatedDto: {
      customerId: string;
      updated: boolean;
    };
    GoogleNegativeListsRequestDto: {
      accountId?: string;
      adAccountId?: string;
      customerId?: string;
      listIds: string[];
      platform?: "google";
      stage?: boolean;
    };
    GoogleNewSitelinkDto: {
      description1?: string;
      description2?: string;
      linkUrl: string;
      text: string;
    };
    GooglePaymentsAccountDto: {
      currency: string | null;
      name: string | null;
      payingManagerCustomerId: string | null;
      paymentsAccountId: string;
      paymentsProfileId: string | null;
    };
    GooglePolicySummaryDto: {
      approvalStatus: string | null;
      policyTopics: Record<string, unknown>[];
      reviewStatus: string | null;
    };
    GooglePortfolioDto: {
      id: string;
      name: string;
    };
    GoogleRecommendationApplyDto: {
      parameters?: Record<string, unknown>;
      resourceName: string;
      revision: string;
    };
    GoogleRecommendationDto: {
      adGroupId: string | null;
      campaignBudgetId: string | null;
      campaignId: string | null;
      campaignIds: string[];
      details: Record<string, unknown> | null;
      dismissed: boolean;
      id: string;
      impact: components['schemas']["GoogleRecommendationImpactDto"] | null;
      resourceName: string;
      revision: string;
      type: string;
    };
    GoogleRecommendationImpactDto: {
      base: components['schemas']["GoogleRecommendationMetricsDto"];
      potential: components['schemas']["GoogleRecommendationMetricsDto"];
    };
    GoogleRecommendationListDto: {
      adAccountId: string;
      cachedAt: string | null;
      recommendations: components['schemas']["GoogleRecommendationDto"][];
      stale: boolean;
    };
    GoogleRecommendationMetricsDto: {
      clicks: number;
      conversions: number;
      conversionsValue: number;
      cost: number;
      impressions: number;
      videoViews: number;
    };
    GoogleRecommendationResultDto: {
      error?: string;
      resourceName: string;
      status: "dismissed" | "failed";
    };
    GoogleRecommendationResultsDto: {
      adAccountId: string;
      results: components['schemas']["GoogleRecommendationResultDto"][];
    };
    GoogleResultActionDto: {
      id: string;
      name: string;
    };
    GoogleSchedulePerformanceDto: {
      byDayOfWeek: components['schemas']["GoogleDayPerformanceDto"][];
      byHour: components['schemas']["GoogleHourPerformanceDto"][];
      windowDays: number | null;
    };
    GoogleScheduleWindowDto: {
      bidModifier: number | null;
      criterionId: string;
      dayOfWeek: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      endHour: number;
      endMinute: number;
      resourceName: string;
      startHour: number;
      startMinute: number;
    };
    GoogleScheduleWindowRequestDto: {
      bidModifier?: number | null;
      dayOfWeek: "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY" | "SUNDAY";
      endHour: number;
      endMinute?: 0 | 15 | 30 | 45;
      startHour: number;
      startMinute?: 0 | 15 | 30 | 45;
    };
    GoogleSearchConsoleSelectSiteDto: {
      pendingDataToken: string;
      redirect_url?: string;
      siteUrl: string;
    };
    GoogleSearchConsoleSiteDto: {
      permissionLevel: "siteOwner" | "siteFullUser" | "siteRestrictedUser";
      siteUrl: string;
    };
    GoogleSearchConsoleSitesResponseDto: {
      sites: components['schemas']["GoogleSearchConsoleSiteDto"][];
    };
    GoogleSharedBudgetCreatedDto: {
      budget: components['schemas']["GoogleSharedBudgetResultDto"];
    };
    GoogleSharedBudgetDto: {
      amount: number | null;
      campaignCount: number;
      deliveryMethod: string | null;
      id: string;
      name: string;
      status: string | null;
      type: "daily" | "lifetime" | null;
    };
    GoogleSharedBudgetListDto: {
      budgets: components['schemas']["GoogleSharedBudgetDto"][];
      customerId: string;
    };
    GoogleSharedBudgetRequestDto: {
      accountId: string;
      adAccountId?: string;
      amount: number;
      customerId?: string;
      name: string;
      stage?: boolean;
      type?: "daily" | "lifetime";
    };
    GoogleSharedBudgetResultDto: {
      customerId: string;
      id: string;
      resourceName: string;
    };
    GoogleSharedNegativeListDto: {
      id: string;
      memberCount: number;
      name: string;
      referenceCount: number;
      resourceName: string;
    };
    GoogleSitelinkFieldsDto: {
      description1?: string;
      description2?: string;
      linkText?: string;
      linkUrl?: string;
    };
    GoogleSitelinkUpdateDto: {
      assetResourceName: string;
      finalUrls?: string[];
      sitelinkAsset?: components['schemas']["GoogleSitelinkFieldsDto"];
    };
    GoogleSnippetFieldsDto: {
      header: "Amenities" | "Brands" | "Courses" | "Degree programs" | "Destinations" | "Featured hotels" | "Insurance coverage" | "Models" | "Neighborhoods" | "Service catalog" | "Shows" | "Styles" | "Types";
      values: string[];
    };
    GoogleSnippetUpdateDto: {
      assetResourceName: string;
      structuredSnippetAsset: components['schemas']["GoogleSnippetFieldsDto"];
    };
    GoogleTagSnippetDto: {
      eventSnippet?: string;
      globalSiteTag?: string;
      pageFormat?: string;
      type: string;
    };
    GoogleTargetDeviceDto: {
      bidModifier: number | null;
      device: string;
      included: boolean;
    };
    GoogleTargetLanguageDto: {
      code: string;
      id: string;
      name: string;
    };
    GoogleTargetLocationDto: {
      canonicalName: string | null;
      countryCode: string | null;
      geoTargetId: string;
      name: string | null;
      negative: boolean;
      type: string | null;
    };
    GoogleTargetingChangesDto: {
      devices?: Array<"MOBILE" | "DESKTOP" | "TABLET" | "CONNECTED_TV" | {
        bidModifier?: number;
        device: "MOBILE" | "DESKTOP" | "TABLET" | "CONNECTED_TV";
      }>;
      excludedLocations?: string[] | {
        cities?: Array<string | {
          key: string;
          name?: string;
        }>;
        countries?: string[];
        metros?: Array<string | {
          key: string;
          name?: string;
        }>;
        regions?: Array<string | {
          key: string;
          name?: string;
        }>;
        zips?: Array<string | {
          key: string;
          name?: string;
        }>;
      };
      excludedUserLists?: string[];
      languages?: string[];
      locationTargetingType?: "presence" | "presence_or_interest";
      locations?: string[] | {
        cities?: Array<string | {
          key: string;
          name?: string;
        }>;
        countries?: string[];
        metros?: Array<string | {
          key: string;
          name?: string;
        }>;
        regions?: Array<string | {
          key: string;
          name?: string;
        }>;
        zips?: Array<string | {
          key: string;
          name?: string;
        }>;
      };
    };
    GoogleTargetingRequestDto: {
      accountId?: string;
      adAccountId?: string;
      customerId?: string;
      platform: "google";
      targeting: components['schemas']["GoogleTargetingChangesDto"];
    };
    GoogleTargetingUpdatedDto: {
      campaignId: string;
      devices: components['schemas']["GoogleTargetDeviceDto"][];
      excludedLocations: components['schemas']["GoogleTargetLocationDto"][];
      excludedUserLists?: string[];
      languages: components['schemas']["GoogleTargetLanguageDto"][];
      locationTargetingType: "presence" | "presence_or_interest" | null;
      locations: components['schemas']["GoogleTargetLocationDto"][];
      updated: string[];
    };
    GoogleTreeClientDto: {
      currency: string | null;
      customerId: string;
      hidden: boolean;
      level: number;
      linkStatus: "ACTIVE" | "PENDING" | null | null;
      manager: boolean;
      managerLinkId: string | null;
      name: string | null;
      parentCustomerId: string | null;
      status: string | null;
      testAccount: boolean;
      timeZone: string | null;
    };
    GoogleTreeRootDto: {
      clients: components['schemas']["GoogleTreeClientDto"][];
      currency: string | null;
      customerId: string;
      manager: boolean;
      managerLinks: components['schemas']["GoogleManagerLinkDto"][];
      name: string | null;
      status: string | null;
      testAccount: boolean;
      timeZone: string | null;
    };
    GoogleUnavailableCustomerDto: {
      customerId: string;
      reason: string;
    };
    GoogleUserInvitationDto: {
      accessRole: "ADMIN" | "STANDARD" | "READ_ONLY" | "EMAIL_ONLY" | "UNKNOWN";
      createdAt: string | null;
      emailAddress: string;
      invitationId: string;
      status: "PENDING" | "DECLINED" | "EXPIRED" | "UNKNOWN";
    };
    GoogleUserInvitationListDto: {
      cachedAt: string | null;
      customerId: string;
      invitations: components['schemas']["GoogleUserInvitationDto"][];
      stale: boolean;
    };
    GoogleUserInvitationRevokedDto: {
      customerId: string;
      invitationId: string;
      revoked: boolean;
    };
    GoogleUserInviteRequestDto: {
      accessRole: "ADMIN" | "STANDARD" | "READ_ONLY" | "EMAIL_ONLY";
      accountId: string;
      adAccountId: string;
      emailAddress: string;
      validateOnly?: boolean;
    };
    GoogleUserInvitedDto: {
      accessRole: "ADMIN" | "STANDARD" | "READ_ONLY" | "EMAIL_ONLY";
      customerId: string;
      emailAddress: string;
      invitationId: string | null;
      multiPartyAuthReviewId: string | null;
      status: "PENDING" | "PENDING_APPROVAL";
      validateOnly: boolean;
    };
    GrantMetaPagePartnerDto: {
      businessId: string;
      permittedTasks?: Array<"MANAGE" | "CREATE_CONTENT" | "MODERATE" | "MESSAGING" | "ADVERTISE" | "ANALYZE" | "MODERATE_COMMUNITY" | "MANAGE_JOBS" | "PAGES_MESSAGING" | "PAGES_MESSAGING_SUBSCRIPTIONS" | "READ_PAGE_MAILBOXES" | "VIEW_MONETIZATION_INSIGHTS" | "MANAGE_LEADS" | "CASHIER_ROLE" | "GLOBAL_STRUCTURE_MANAGEMENT" | "PROFILE_PLUS_FULL_CONTROL" | "PROFILE_PLUS_MANAGE" | "PROFILE_PLUS_FACEBOOK_ACCESS" | "PROFILE_PLUS_CREATE_CONTENT" | "PROFILE_PLUS_MODERATE" | "PROFILE_PLUS_MODERATE_DELEGATE_COMMUNITY" | "PROFILE_PLUS_MESSAGING" | "PROFILE_PLUS_ADVERTISE" | "PROFILE_PLUS_ANALYZE" | "PROFILE_PLUS_REVENUE" | "PROFILE_PLUS_MANAGE_LEADS" | "PROFILE_PLUS_CREATIVE_MANAGEMENT" | "PROFILE_PLUS_CREATOR_MANAGEMENT" | "PROFILE_PLUS_GLOBAL_STRUCTURE_MANAGEMENT">;
    };
    HeldTargetDecisionDto: {
      heldSince: string;
      id: string;
      notifiedAt: string;
    };
    HidePostResponseDto: {
      mediaIds: string[];
      mediaItems: components['schemas']["PostMediaItemDto"][];
      message: string;
      post: components['schemas']["PostDetailDto"];
      targets: components['schemas']["PostDetailTargetDto"][];
    };
    HubSpotContactPropertiesResponseDto: {
      properties: components['schemas']["HubSpotContactPropertyDto"][];
    };
    HubSpotContactPropertyDto: {
      label: string;
      name: string;
      options: components['schemas']["HubSpotContactPropertyOptionDto"][];
      type: string;
    };
    HubSpotContactPropertyOptionDto: {
      label: string;
      value: string;
    };
    HubSpotQualifiedLeadsDto: {
      enabled: boolean;
      property: string;
      values: string[];
    };
    HubSpotSettingsDto: {
      _id: string;
      contactDefaults: Record<string, string>;
      hubDomain: string | null;
      hubId: string;
      logDeliveryStatus: boolean;
      logMessages: boolean;
      platform: "hubspot";
      qualifiedLeads: components['schemas']["HubSpotQualifiedLeadsDto"] | null;
      reportDeals: boolean;
      scopes: string[];
      syncContacts: boolean;
      syncIssue: Record<string, unknown> | null;
      useDealsAsResults: boolean;
    };
    HubSpotSettingsResponseDto: {
      account: components['schemas']["HubSpotSettingsDto"];
    };
    ImapAuthGuideDto: {
      helpUrl?: string;
      kind: "password" | "app_password" | "oauth";
      label: string;
      steps?: string[];
      why?: string;
    };
    ImapConnectResultDto: {
      account?: components['schemas']["ImapConnectedAccountDto"];
      created: boolean;
      dryRun: boolean;
      folders: components['schemas']["ImapFoldersDto"];
      reconnected: boolean;
      settings: components['schemas']["ImapSettingsDto"];
      stages: components['schemas']["ImapStagesDto"];
    };
    ImapConnectedAccountDto: {
      _id: string;
      displayName: string;
      platform: "imap";
      profileId: string;
      username: string;
    };
    ImapDiscoveryDto: {
      auth: components['schemas']["ImapAuthGuideDto"] | null;
      confidence: "high" | "medium" | "low";
      email: string;
      imap: components['schemas']["ImapServerDto"] | null;
      preflight: components['schemas']["ImapPreflightDto"][];
      provider: components['schemas']["ImapProviderDto"] | null;
      reason: string | null;
      route: "imap" | "google_oauth" | "microsoft_oauth" | "unsupported";
      smtp: components['schemas']["ImapServerDto"] | null;
      source: "preset" | "mx" | "srv" | "probe" | "none";
      suggestedEmail: string | null;
      unsupportedReason: "proton_requires_bridge" | "forwarding_only" | "domain_typo" | "no_mail_domain" | null | null;
    };
    ImapDiscoveryResponseDto: {
      data: components['schemas']["ImapDiscoveryDto"];
    };
    ImapFoldersDto: {
      archive?: string;
      drafts?: string;
      sent?: string;
      spam?: string;
      trash?: string;
    };
    ImapPreflightDto: {
      id: "enable_imap";
      text: string;
      url?: string;
    };
    ImapProviderDto: {
      id: string | null;
      name: string | null;
    };
    ImapServerDto: {
      host: string;
      port: number;
      security: "tls" | "starttls";
      username?: string;
    };
    ImapServerInputDto: {
      host?: string;
      password?: string;
      port?: number;
      security?: "tls" | "starttls";
      username?: string;
    };
    ImapSettingsDto: {
      imap: components['schemas']["ImapServerDto"];
      smtp: components['schemas']["ImapServerDto"];
      source: string;
    };
    ImapStagesDto: {
      imapAuth: "ok" | "failed" | "skipped";
      imapConnect: "ok" | "failed" | "skipped";
      smtpAuth: "ok" | "failed" | "skipped";
      smtpConnect: "ok" | "failed" | "skipped";
    };
    ImessageAudienceContactDto: {
      accountId: string;
      contact: string;
      conversationId: string;
      firstSeenAt: string | null;
      lastMessage: string | null;
      lastMessageAt: string | null;
      name: string | null;
      optIn: components['schemas']["ImessageAudienceOptInDto"] | null;
      subscribed: boolean;
    };
    ImessageAudienceOptInDto: {
      at: string;
      parameters: Record<string, unknown>;
    };
    ImessageAudienceResponseDto: {
      contacts: components['schemas']["ImessageAudienceContactDto"][];
      limit: number;
      skip: number;
      total: number;
    };
    ImessageAvailableNumberDto: {
      id: string;
      phone: string;
      region: string;
    };
    ImessageAvailableNumbersResponseDto: {
      numbers: components['schemas']["ImessageAvailableNumberDto"][];
      region: "US" | "GB" | null;
    };
    ImessageContactCardDto: {
      firstName: string;
      lastName?: string;
      photoUrl?: string;
    };
    ImessageOptInLinkDto: {
      id: string;
      imessage: string;
      sms: string | null;
      url: string;
      whatsapp: string | null;
    };
    ImessageOptInLinkResponseDto: {
      link: components['schemas']["ImessageOptInLinkDto"];
      success: boolean;
    };
    ImessageSenderDto: {
      displayName: string;
      id: string;
      isActive: boolean;
      optInLink: string | null;
      platform: "imessage";
      profileId: string | null;
      provider: string;
      sender: string;
      senderVerified: boolean;
    };
    ImessageSenderHealthDto: {
      imessage?: "active" | "degradation" | "outage";
      whatsapp?: "active" | "degradation" | "outage";
    };
    ImessageSenderLifecycleDto: {
      accountId: string | null;
      callForwardingAvailable: boolean;
      callForwardingNumber: string | null;
      createdAt: string;
      displayName: string | null;
      failureReason: string | null;
      handle: string | null;
      id: string;
      kind: "phone" | "email";
      optInLink: string | null;
      priceCents: number;
      profileId: string;
      provider: string;
      region: "US" | "GB" | null | null;
      status: "ordering" | "awaiting_payment" | "activating" | "active" | "suspended" | "canceled" | "failed";
    };
    ImessageSenderLifecycleResponseDto: {
      sender: components['schemas']["ImessageSenderLifecycleDto"];
      success: boolean;
    };
    ImessageSenderOrdersResponseDto: {
      senders: components['schemas']["ImessageSenderLifecycleDto"][];
    };
    ImessageSenderStatusResponseDto: {
      health: components['schemas']["ImessageSenderHealthDto"] | null;
      imessageLink: string | null;
      sender: components['schemas']["ImessageSenderLifecycleDto"];
      success: boolean;
    };
    ImessageSendersResponseDto: {
      senders: components['schemas']["ImessageSenderDto"][];
    };
    ImessageSubscriptionResponseDto: {
      conversationId: string;
      subscribed: boolean;
      success: boolean;
    };
    ImessageWebhookDto: {
      authorization: string;
      url: string;
    };
    ImpactCredentialsRequestDto: {
      accountSid: string;
      authToken: string;
      eventTypeId: string;
      name?: string;
      profileId: string;
      programId: string;
      redirect_url?: string;
      state?: string;
    };
    ImpactCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      destinationId: string;
      redirectUrl?: string;
    };
    InboxAddonAccessDto: {
      appSumoTier: number | string | null;
      canAddToSubscription: boolean;
      hasAccess: boolean;
      inbox: components['schemas']["AddonPriceDto"];
      inheritedFromRootUser: boolean;
      isAppSumoUser: boolean;
      plan: components['schemas']["AddonPlanDto"];
      reason?: "free_plan" | "appsumo_no_inbox" | "no_inbox";
      required: boolean;
      subscription: components['schemas']["AddonSubscriptionDto"] | null;
      trialAvailable: boolean;
    };
    InboxAnalyticsDailyBucketDto: {
      date: string;
      failed: number;
      read: number;
      received: number;
      sent: number;
    };
    InboxAnalyticsPaginationDto: {
      hasMore: boolean;
      limit: number;
      page: number;
      total: number;
      totalPages: number;
    };
    InboxAnalyticsPlatformBucketDto: {
      failed: number;
      platform: "facebook" | "instagram" | "telegram" | "slack" | "whatsapp";
      read: number;
      received: number;
      sent: number;
    };
    InboxAnalyticsSummaryDto: {
      failed: number;
      read: number;
      received: number;
      sent: number;
      uniqueConversations: number;
    };
    InboxCapabilityDto: {
      comments: boolean;
      dm: boolean;
      mentions: boolean;
      reactions: boolean;
      reviews: boolean;
    };
    InboxCommentEditRequestDto: {
      accountId: string;
      content: string;
      platform: "reddit";
    };
    InboxCommentEditResponseDto: {
      commentId: string;
      platform: "reddit";
      status: "success";
    };
    InboxCommentLikeRequestDto: {
      accountId: string;
      cid?: string;
    };
    InboxCommentLikeResponseDto: {
      commentId: string;
      likeUri?: string;
      liked: true;
      platform: "bluesky" | "instagram" | "reddit";
      status: "success";
    };
    InboxCommentListFailedAccountDto: {
      accountId: string;
      accountUsername: string | null;
      code: string | null;
      error: string;
      platform: string;
      retryAfter: number | null;
    };
    InboxCommentListMetaDto: {
      accountsFailed: number;
      accountsQueried: number;
      accountsSkipped: components['schemas']["InboxCommentListSkippedAccountDto"][];
      failedAccounts: components['schemas']["InboxCommentListFailedAccountDto"][];
      lastUpdated: string;
    };
    InboxCommentListPaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    InboxCommentListResponseDto: {
      data: components['schemas']["InboxCommentedPostDto"][];
      meta: components['schemas']["InboxCommentListMetaDto"];
      pagination: components['schemas']["InboxCommentListPaginationDto"];
    };
    InboxCommentListSkippedAccountDto: {
      accountId: string;
      platform: string;
    };
    InboxCommentPinRequestDto: {
      accountId: string;
    };
    InboxCommentPinResponseDto: {
      commentId?: string;
      pinned?: boolean;
      platform?: string;
      status?: string;
    };
    InboxCommentUnlikeResponseDto: {
      commentId: string;
      liked: false;
      platform: "bluesky" | "instagram" | "reddit";
      status: "success";
    };
    InboxCommentedPostDto: {
      accountId: string;
      accountUsername?: string;
      adId?: string;
      cid?: string | null;
      commentCount: number;
      content?: string;
      createdTime: string;
      id: string;
      isAd: boolean;
      likeCount?: number;
      permalink: string | null;
      picture: string | null;
      placement?: "facebook" | "instagram";
      platform: "facebook" | "instagram" | "twitter" | "bluesky" | "threads" | "youtube" | "linkedin" | "reddit" | "metaads";
      subreddit?: string | null;
    };
    InboxConversationAnalyticsItemDto: {
      accountId: string;
      conversationId: string;
      failed: number;
      firstMessageAt: string;
      lastMessage: string | null;
      lastMessageAt: string;
      mongoId: string | null;
      participantName: string | null;
      participantPicture: string | null;
      participantUsername: string | null;
      platform: "facebook" | "instagram" | "telegram" | "slack" | "whatsapp";
      read: number;
      received: number;
      sent: number;
      totalMessages: number;
    };
    InboxConversationAnalyticsListResponseDto: {
      from: string;
      items: components['schemas']["InboxConversationAnalyticsItemDto"][];
      pagination: components['schemas']["InboxAnalyticsPaginationDto"];
      success: true;
      to: string | null;
    };
    InboxConversationAnalyticsResponseDto: {
      bySource: components['schemas']["InboxConversationSourceDto"][];
      conversationId: string;
      from: string;
      mongoId: string | null;
      platform: "facebook" | "instagram" | "telegram" | "slack" | "whatsapp" | null;
      success: true;
      summary: components['schemas']["InboxConversationSummaryDto"];
      timeseries: components['schemas']["InboxAnalyticsDailyBucketDto"][];
      to: string | null;
    };
    InboxConversationCreateDataDto: {
      conversationId: string;
      messageId: string;
      participantId: string;
    };
    InboxConversationCreateInputDto: {
      accountId: string;
      message: string;
      participantId: string;
    };
    InboxConversationCreateResponseDto: {
      data: components['schemas']["InboxConversationCreateDataDto"];
      success: true;
    };
    InboxConversationDetailsDto: {
      accountId?: string;
      accountUsername?: string;
      id?: string;
      instagramProfile?: components['schemas']["InboxConversationInstagramProfileDto"] | null;
      lastMessage?: string;
      lastMessageAt?: string;
      metadata?: Record<string, unknown> | null;
      participantId?: string;
      participantName?: string;
      participantVerifiedType?: "blue" | "government" | "business" | "none" | null;
      participants?: components['schemas']["InboxConversationParticipantDto"][];
      platform?: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      status?: "active" | "archived";
      updatedTime?: string;
    };
    InboxConversationDetailsResponseDto: {
      data?: components['schemas']["InboxConversationDetailsDto"];
    };
    InboxConversationDto: {
      accountId: string;
      id: string;
      lastMessageAt?: string | null;
      participantId: string;
      participantName?: string;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      unreadCount?: number;
      windowExpiresAt?: string | null;
    };
    InboxConversationFailedAccountDto: {
      accountId: string;
      code: string;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
    };
    InboxConversationInstagramProfileDto: {
      fetchedAt?: string | null;
      followerCount?: number | null;
      isFollower?: boolean | null;
      isFollowing?: boolean | null;
      isVerified?: boolean | null;
    };
    InboxConversationMessageDto: {
      accountId?: string;
      attachments?: components['schemas']["InboxMessageAttachmentDto"][];
      contentNotRetained?: boolean;
      conversationId?: string;
      createdAt?: string;
      deletedAt?: string | null;
      deliveredAt?: string | null;
      deliveryError?: components['schemas']["InboxMessageDeliveryErrorDto"] | null;
      deliveryStatus?: "sent" | "delivered" | "read" | "failed" | "deleted" | null;
      direction?: "incoming" | "outgoing";
      editCount?: number;
      editHistory?: components['schemas']["InboxMessageEditHistoryEntryDto"][];
      editedAt?: string | null;
      id?: string;
      isDeleted?: boolean;
      isEdited?: boolean;
      isStoryMention?: boolean | null;
      message?: string;
      metadata?: Record<string, unknown>;
      platform?: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      reactions?: components['schemas']["InboxMessageReactionDto"][];
      readAt?: string | null;
      senderId?: string;
      senderName?: string | null;
      senderVerifiedType?: "blue" | "government" | "business" | "none" | null;
      sentAt?: string | null;
      sentVia?: "human" | "api" | "broadcast" | "sequence" | "workflow" | "comment_automation" | "bulk-api" | null;
      storyReply?: boolean | null;
      storyReplyLinkStickerUrl?: string | null;
      subject?: string | null;
    };
    InboxConversationMessagesPaginationDto: {
      hasMore?: boolean;
      nextCursor?: string | null;
    };
    InboxConversationMessagesResponseDto: {
      lastUpdated?: string;
      messages?: components['schemas']["InboxConversationMessageDto"][];
      pagination?: components['schemas']["InboxConversationMessagesPaginationDto"];
      sortOrderApplied?: "asc" | "desc";
      status?: string;
    };
    InboxConversationParticipantDto: {
      id?: string;
      name?: string;
    };
    InboxConversationSearchConversationDto: {
      accountId: string;
      id: string;
      lastMessage: string | null;
      lastMessageAt: string | null;
      participantName: string | null;
      participantPicture: string | null;
      participantUsername: string | null;
      platform: "facebook" | "instagram" | "telegram" | "whatsapp" | "line" | "wechat" | "imessage" | "viber";
      status: "active" | "archived";
    };
    InboxConversationSearchFailedAccountDto: {
      accountId: string;
      accountUsername: string | null;
      error: string;
      platform: string;
    };
    InboxConversationSearchItemDto: {
      conversation: components['schemas']["InboxConversationSearchConversationDto"];
      matchCount: number;
      matches: components['schemas']["InboxConversationSearchMessageDto"][];
    };
    InboxConversationSearchMessageDto: {
      direction: "incoming" | "outgoing";
      id: string;
      text: string | null;
      timestamp: string;
    };
    InboxConversationSearchMetaDto: {
      accountsFailed: number;
      accountsQueried: number;
      accountsSkipped: components['schemas']["InboxConversationSearchSkippedAccountDto"][];
      failedAccounts: components['schemas']["InboxConversationSearchFailedAccountDto"][];
      lastUpdated: string;
    };
    InboxConversationSearchPaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    InboxConversationSearchResponseDto: {
      data: components['schemas']["InboxConversationSearchItemDto"][];
      meta: components['schemas']["InboxConversationSearchMetaDto"];
      pagination: components['schemas']["InboxConversationSearchPaginationDto"];
    };
    InboxConversationSearchSkippedAccountDto: {
      accountId: string;
      platform: "slack";
    };
    InboxConversationSourceDto: {
      count: number;
      source: "(unspecified)" | "human" | "workflow" | "sequence" | "broadcast" | "comment_automation" | "api" | "contact" | "platform";
    };
    InboxConversationSummaryDto: {
      failed: number;
      firstMessageAt: string | null;
      lastMessageAt: string | null;
      read: number;
      received: number;
      sent: number;
      totalMessages: number;
    };
    InboxConversationsMetaDto: {
      accountsFailed: number;
      accountsQueried: number;
      failedAccounts: components['schemas']["InboxConversationFailedAccountDto"][];
      lastUpdated: string;
    };
    InboxConversationsPaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    InboxConversationsResponseDto: {
      data: components['schemas']["InboxConversationDto"][];
      meta: components['schemas']["InboxConversationsMetaDto"];
      pagination: components['schemas']["InboxConversationsPaginationDto"];
    };
    InboxHeatmapBucketDto: {
      dow: number;
      hour: number;
      read: number;
      received: number;
      sent: number;
    };
    InboxHeatmapResponseDto: {
      buckets: components['schemas']["InboxHeatmapBucketDto"][];
      from: string;
      success: true;
      to: string | null;
    };
    InboxLabelDto: {
      id: string;
      name: string;
    };
    InboxLabelResponseDto: {
      label: components['schemas']["InboxLabelDto"];
    };
    InboxLabelsResponseDto: {
      labels: components['schemas']["InboxLabelDto"][];
    };
    InboxMentionDto: {
      accountId: string;
      accountUsername: string;
      authorName?: string | null;
      authorPicture?: string | null;
      authorUrn?: string | null;
      authorUsername?: string | null;
      content?: string | null;
      contentNotRetained?: boolean;
      createdAt: string;
      id: string;
      organizationalEntity: string;
      permalink?: string | null;
      platform: "linkedin";
      publishedAt: string;
    };
    InboxMentionReplyInputDto: {
      accountId: string;
      commentId?: string;
      mediaId: string;
      message: string;
    };
    InboxMentionReplyResponseDto: {
      id: string;
      success: boolean;
    };
    InboxMentionsMetaDto: {
      sortOrder: "asc" | "desc";
      total: number;
    };
    InboxMentionsPaginationDto: {
      cursor?: string | null;
      hasMore: boolean;
    };
    InboxMentionsResponseDto: {
      data: components['schemas']["InboxMentionDto"][];
      meta: components['schemas']["InboxMentionsMetaDto"];
      pagination: components['schemas']["InboxMentionsPaginationDto"];
    };
    InboxMessageAttachmentDto: {
      filename?: string | null;
      id?: string;
      previewUrl?: string | null;
      refreshUrl?: string | null;
      type?: "image" | "video" | "audio" | "file" | "sticker" | "share";
      url?: string;
    };
    InboxMessageAttachmentResponseDto: {
      refreshed?: boolean;
      status?: string;
      url?: string;
    };
    InboxMessageDeliveryErrorDto: {
      code?: number;
      message?: string;
      title?: string;
    };
    InboxMessageEditAttachmentDto: {
      type?: string;
      url?: string;
    };
    InboxMessageEditHistoryEntryDto: {
      attachments: components['schemas']["InboxMessageEditAttachmentDto"][];
      editedAt: string;
      text: string | null;
    };
    InboxMessageKeyboardButtonDto: {
      callbackData?: string;
      text: string;
      url?: string;
    };
    InboxMessageReactionDto: {
      emoji?: string;
      fromMe?: boolean;
      reactedAt?: string;
    };
    InboxMessageReplyMarkupDto: {
      keyboard: components['schemas']["InboxMessageKeyboardButtonDto"][][];
      oneTime?: boolean;
      type: "inline_keyboard" | "reply_keyboard";
    };
    InboxMetricAccountDto: {
      displayName: string | null;
      username: string | null;
    };
    InboxMetricConversationDto: {
      lastMessage: string | null;
      participantName: string | null;
      participantPicture: string | null;
      participantUsername: string | null;
      platformConversationId: string;
    };
    InboxMetricRowDto: {
      account?: components['schemas']["InboxMetricAccountDto"];
      accountId?: string;
      conversation?: components['schemas']["InboxMetricConversationDto"];
      conversationId?: string;
      date: string;
      dayOfWeek?: number;
      firstMessageAt?: string | null;
      hour?: number;
      lastMessageAt?: string | null;
      metrics: Record<string, number | null>;
      platform?: string;
      responseTimeBucket?: components['schemas']["ResponseTimeBucketDto"];
      source?: string | null;
    };
    InboxMetricsMetaDto: {
      entity: "inbox";
      fromDate: string;
      granularity: "total" | "day" | "week";
      groupBy: string[];
      stale: boolean;
      staleSince: string | null;
      toDate: string;
      total: number | null;
      totalIsCapped: boolean;
    };
    InboxMetricsResponseDto: {
      data: components['schemas']["InboxMetricRowDto"][];
      meta: components['schemas']["InboxMetricsMetaDto"];
      pagination: components['schemas']["PlatformQueryPaginationDto"];
    };
    InboxPostLikeRequestDto: {
      accountId: string;
      cid?: string;
    };
    InboxPostLikeResponseDto: {
      likeUri?: string;
      liked: true;
      platform: "bluesky" | "youtube";
      postId: string;
      status: "success";
    };
    InboxPostUnlikeResponseDto: {
      liked: false;
      platform: "bluesky" | "youtube";
      postId: string;
      status: "success";
    };
    InboxPrivateReplyButtonDto: {
      payload?: string;
      phone?: string;
      title: string;
      type: "url" | "postback" | "phone";
      url?: string;
    };
    InboxPrivateReplyInputDto: {
      accountId: string;
      buttons?: components['schemas']["InboxPrivateReplyButtonDto"][];
      message: string;
      quickReplies?: components['schemas']["InboxPrivateReplyQuickReplyDto"][];
    };
    InboxPrivateReplyQuickReplyDto: {
      imageUrl?: string;
      payload: string;
      title: string;
    };
    InboxPrivateReplyResponseDto: {
      commentId: string;
      messageId: string;
      platform: "instagram" | "facebook";
      status: string;
    };
    InboxResponseTimeHistogramBucketDto: {
      bucket: "0-1m" | "1-5m" | "5-15m" | "15-60m" | "1-4h" | "4-24h" | "1d+";
      count: number;
      lowerSeconds: number;
      upperSeconds: number | null;
    };
    InboxResponseTimeResponseDto: {
      from: string;
      histogram: components['schemas']["InboxResponseTimeHistogramBucketDto"][];
      success: true;
      summary: components['schemas']["InboxResponseTimeSummaryDto"];
      to: string | null;
    };
    InboxResponseTimeSummaryDto: {
      fastestSeconds?: number;
      meanSeconds?: number;
      medianSeconds?: number;
      p90Seconds?: number;
      p99Seconds?: number;
      sampleSize: number;
      slowestSeconds?: number;
    };
    InboxReviewDto: {
      accountId: string;
      accountUsername?: string;
      created: string;
      hasPhotos: boolean;
      hasReply: boolean;
      id: string;
      locationId: string;
      locationName?: string;
      photoCount: number;
      photos: components['schemas']["InboxReviewPhotoDto"][];
      platform: "googlebusiness";
      rating: number;
      reply: components['schemas']["InboxReviewReplyDetailDto"] | null;
      reviewer: components['schemas']["InboxReviewReviewerDto"];
      text?: string;
    };
    InboxReviewFailedAccountDto: {
      accountId: string;
      code: string;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
    };
    InboxReviewPhotoDto: {
      url: string;
    };
    InboxReviewReplyDeleteInputDto: {
      accountId: string;
    };
    InboxReviewReplyDeleteResponseDto: {
      message: "Reply deleted successfully";
      platform: "googlebusiness";
      status: "success";
    };
    InboxReviewReplyDetailDto: {
      created: string | null;
      text: string;
    };
    InboxReviewReplyInputDto: {
      accountId: string;
      message: string;
    };
    InboxReviewReplyResponseDto: {
      platform: "googlebusiness";
      reply: components['schemas']["InboxReviewReplyDetailDto"];
      status: "success";
    };
    InboxReviewReviewerDto: {
      displayName?: string;
      id: string;
      isAnonymous: boolean;
      profilePhotoUrl: string | null;
    };
    InboxReviewsMetaDto: {
      accountsFailed: number;
      accountsQueried: number;
      failedAccounts: components['schemas']["InboxReviewFailedAccountDto"][];
      lastUpdated: string;
    };
    InboxReviewsPaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    InboxReviewsResponseDto: {
      data: components['schemas']["InboxReviewDto"][];
      meta: components['schemas']["InboxReviewsMetaDto"];
      pagination: components['schemas']["InboxReviewsPaginationDto"];
      status: "success";
      summary: components['schemas']["InboxReviewsSummaryDto"];
    };
    InboxReviewsSummaryDto: {
      averageRating: number | null;
      totalReviews: number;
    };
    InboxSettingsDto: {
      inboxSyncEnabled: boolean;
    };
    InboxSourceBreakdownResponseDto: {
      from: string;
      sources: components['schemas']["InboxSourceRowDto"][];
      success: true;
      to: string | null;
    };
    InboxSourcePlatformDto: {
      platform: "facebook" | "instagram" | "telegram" | "slack" | "whatsapp";
      read: number;
      received: number;
      sent: number;
    };
    InboxSourceRowDto: {
      byPlatform: components['schemas']["InboxSourcePlatformDto"][];
      read: number;
      received: number;
      sent: number;
      source: "(unspecified)" | "human" | "workflow" | "sequence" | "broadcast" | "comment_automation" | "api" | "contact" | "platform";
    };
    InboxTopAccountDto: {
      accountId: string;
      conversations: number;
      displayName: string;
      medianResponseSeconds?: number;
      platform: "facebook" | "instagram" | "telegram" | "slack" | "whatsapp";
      received: number;
      repliedCount: number;
      sent: number;
      total: number;
      username: string;
    };
    InboxTopAccountsResponseDto: {
      accounts: components['schemas']["InboxTopAccountDto"][];
      from: string;
      success: true;
      to: string | null;
    };
    InboxUnreadCountDataDto: {
      capped: boolean;
      unreadConversations: number;
    };
    InboxUnreadCountMetaDto: {
      accountsQueried: number;
      accountsSkipped: components['schemas']["InboxUnreadCountSkippedAccountDto"][];
    };
    InboxUnreadCountResponseDto: {
      data: components['schemas']["InboxUnreadCountDataDto"];
      meta: components['schemas']["InboxUnreadCountMetaDto"];
    };
    InboxUnreadCountSkippedAccountDto: {
      accountId: string;
      platform: "slack";
    };
    InboxVolumeResponseDto: {
      byPlatform: components['schemas']["InboxAnalyticsPlatformBucketDto"][];
      from: string;
      success: true;
      summary: components['schemas']["InboxAnalyticsSummaryDto"];
      timeseries: components['schemas']["InboxAnalyticsDailyBucketDto"][];
      to: string | null;
    };
    InitiateCliDeviceAuthDto: {
      deviceName?: string;
    };
    InitiateCliDeviceAuthResultDto: {
      browserUrl: string;
      deviceCode: string;
      expiresAt: string;
      interval: number;
      userCode: string;
    };
    InsightMetricRowDto: {
      breakdown: string | null;
      date: string | null;
      dimension: string | null;
      dimensionId: string | null;
      dimensions?: Record<string, string>;
      metrics: Record<string, number | null>;
    };
    InsightMetricsMetaDto: {
      accountId: string;
      dataDelay: string | null;
      entity: "insights";
      fromDate: string | null;
      granularity: "total" | "day";
      groupBy: string;
      platform: string;
      platformPostId: string | null;
      provisionalSince: string | null;
      stale: boolean;
      timeframe: string | null;
      toDate: string | null;
      unavailableMetrics: components['schemas']["UnavailableInsightMetricDto"][];
      units: Record<string, {
        currency: string | null;
        unit: string;
      }>;
    };
    InsightMetricsResponseDto: {
      data: components['schemas']["InsightMetricRowDto"][];
      meta: components['schemas']["InsightMetricsMetaDto"];
      pagination: components['schemas']["PlatformQueryPaginationDto"];
      retentionCurve?: components['schemas']["InsightRetentionCurveDto"];
    };
    InsightRetentionCurveDto: {
      durationSeconds: number | null;
      fromDate: string;
      points: components['schemas']["YoutubeVideoRetentionPointDto"][];
      provisionalSince: string | null;
      segmentMetricsAvailable: boolean;
      toDate: string;
    };
    InstagramAccountInsightUnavailableMetricDto: {
      message: string;
      metric: "reach" | "views" | "accounts_engaged" | "total_interactions" | "comments" | "likes" | "saves" | "shares" | "replies" | "reposts" | "follows_and_unfollows" | "profile_links_taps" | "follower_count" | "followers_gained" | "followers_lost";
      reason: "not_enrolled" | "permission_missing" | "unsupported_metric" | "no_data" | "unreadable_value" | "mixed_currency" | "upstream_error";
    };
    InstagramAccountInsightsDateRangeDto: {
      since: string;
      until: string;
    };
    InstagramAccountInsightsResponseDto: {
      accountId: string;
      breakdown?: "media_product_type" | "follow_type" | "follower_type" | "contact_button_type";
      dataDelay: "Data may be delayed up to 48 hours";
      dateRange: components['schemas']["InstagramAccountInsightsDateRangeDto"];
      metricType: "time_series" | "total_value";
      metrics: Record<string, {
        breakdowns?: {
          dimension: string;
          value: number;
        }[];
        currency?: string | null;
        total: number;
        unit?: "micro_amount" | "unspecified";
        values?: {
          date: string;
          value: number;
        }[];
      }>;
      platform: "instagram";
      success: true;
      unavailableMetrics?: components['schemas']["InstagramAccountInsightUnavailableMetricDto"][];
    };
    InstagramActiveStoriesResponseDto: {
      data: components['schemas']["InstagramActiveStoryDto"][];
    };
    InstagramActiveStoryDto: {
      id: string;
      mediaProductType?: "STORY" | null;
      mediaType?: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | null;
      mediaUrl?: string | null;
      permalink?: string | null;
      thumbnailUrl?: string | null;
      timestamp?: string | null;
    };
    InstagramAudioAssetDto: {
      audioId: string;
      audioType: "music" | "original_sound" | null;
      coverArtworkThumbnailUrl: string | null;
      displayArtist: string | null;
      downloadUrl: string | null;
      durationInMs: number | null;
      igUsername: string | null;
      isAdsEligible: boolean | null;
      onPlatformAudioPreviewLink: string | null;
      profilePictureUrl: string | null;
      title: string | null;
    };
    InstagramAudioResponseDto: {
      audio: components['schemas']["InstagramAudioAssetDto"];
    };
    InstagramAudioSearchResponseDto: {
      audio: components['schemas']["InstagramAudioAssetDto"][];
    };
    InstagramBusinessDiscoveryDto: {
      media: components['schemas']["InstagramDiscoveredMediaDto"][];
      profile: components['schemas']["InstagramDiscoveredProfileDto"];
    };
    InstagramCollaborationInviteDto: {
      caption: string | null;
      mediaId: string;
      mediaOwnerUsername: string | null;
      mediaUrl: string | null;
    };
    InstagramCollaborationInvitePageDto: {
      data: components['schemas']["InstagramCollaborationInviteDto"][];
      nextCursor: string | null;
    };
    InstagramCollaborationInviteResponseDto: {
      action: "accept" | "decline";
      mediaId: string;
      success: boolean;
    };
    InstagramDemographicsResponseDto: {
      accountId: string;
      demographics: Record<string, {
        dimension: string;
        value: number;
      }[]>;
      metric: "follower_demographics" | "engaged_audience_demographics";
      note: "Demographics show top 45 entries per dimension. Requires 100+ followers.";
      platform: "instagram";
      success: true;
      timeframe: "this_week" | "this_month";
    };
    InstagramDiscoveredMediaDto: {
      caption: string | null;
      children: components['schemas']["InstagramMediaChildDto"][] | null;
      commentsCount: number | null;
      id: string;
      likeCount: number | null;
      mediaProductType: string | null;
      mediaType: string | null;
      mediaUrl: string | null;
      permalink: string | null;
      thumbnailUrl: string | null;
      timestamp: string | null;
      viewCount: number | null;
    };
    InstagramDiscoveredProfileDto: {
      biography: string | null;
      followersCount: number | null;
      followsCount: number | null;
      id: string;
      mediaCount: number | null;
      name: string | null;
      profilePictureUrl: string | null;
      username: string;
      website: string | null;
    };
    InstagramFacebookLoginAccountDto: {
      accountId: string;
      displayName: string;
      isActive: boolean;
      loginMethod: "facebook_login";
      platform: "instagram";
      profilePicture?: string;
      username: string;
    };
    InstagramFacebookLoginIdentityDto: {
      id: string;
      profile_picture_url?: string;
      username: string;
    };
    InstagramFacebookLoginPageDto: {
      id: string;
      instagram_business_account: components['schemas']["InstagramFacebookLoginIdentityDto"];
      name: string;
    };
    InstagramFacebookLoginPagesResponseDto: {
      pages: components['schemas']["InstagramFacebookLoginPageDto"][];
    };
    InstagramFacebookLoginSelectionRequestDto: {
      pageId: string;
      profileId: string;
      redirect_url?: string;
      tempToken: string;
    };
    InstagramFacebookLoginSelectionResponseDto: {
      account: components['schemas']["InstagramFacebookLoginAccountDto"];
      message: string;
      redirect_url?: string;
    };
    InstagramFollowStatusResponseDto: {
      accountId: string;
      followerCount?: number | null;
      isFollowedByAccount?: boolean | null;
      isFollower: boolean | null;
      isVerified?: boolean | null;
      name?: string | null;
      unavailableReason?: "consent_required" | "dm_access_disabled" | "not_messageable" | "error" | null;
      userId: string;
      username?: string | null;
    };
    InstagramHashtagDto: {
      id: string;
      name: string;
    };
    InstagramHashtagMediaDto: {
      caption: string | null;
      commentsCount: number | null;
      id: string;
      likeCount: number | null;
      mediaProductType: string | null;
      mediaType: string | null;
      mediaUrl: string | null;
      permalink: string | null;
      thumbnailUrl: string | null;
      timestamp: string | null;
    };
    InstagramHashtagResearchDto: {
      hashtag: components['schemas']["InstagramHashtagDto"];
      recentMedia: components['schemas']["InstagramHashtagMediaDto"][];
      recentlySearchedCount: number | null;
      topMedia: components['schemas']["InstagramHashtagMediaDto"][];
      weeklySearchLimit: number;
    };
    InstagramIceBreakerDto: {
      payload: string;
      question: string;
    };
    InstagramIceBreakersResponseDto: {
      data: components['schemas']["InstagramIceBreakerDto"][];
    };
    InstagramIdentityDto: {
      igUserId: string;
      profilePictureUrl?: string;
      username: string;
    };
    InstagramLiveMediaDto: {
      id: string;
      mediaProductType: string | null;
      mediaType: string | null;
      timestamp: string | null;
      username: string | null;
    };
    InstagramLiveMediaListDto: {
      data: components['schemas']["InstagramLiveMediaDto"][];
    };
    InstagramMediaChildDto: {
      id: string;
      mediaType: string | null;
      mediaUrl: string | null;
      thumbnailUrl: string | null;
    };
    InstagramMediaCollaboratorDto: {
      id: string;
      inviteStatus: string | null;
      username: string | null;
    };
    InstagramMediaCollaboratorsDto: {
      data: components['schemas']["InstagramMediaCollaboratorDto"][];
    };
    InstagramMentionedCommentDto: {
      id: string;
      likeCount: number | null;
      media: components['schemas']["InstagramMentionedCommentMediaDto"] | null;
      text: string | null;
      timestamp: string | null;
    };
    InstagramMentionedCommentMediaDto: {
      id: string;
    };
    InstagramMentionedMediaDto: {
      caption: string | null;
      commentsCount: number | null;
      id: string;
      likeCount: number | null;
      mediaType: string | null;
      mediaUrl: string | null;
      timestamp: string | null;
      username: string | null;
    };
    InstagramOnlineFollowersDayDto: {
      endTime: string;
      hours: Record<string, number>;
    };
    InstagramOnlineFollowersResponseDto: {
      accountId: string;
      days: components['schemas']["InstagramOnlineFollowersDayDto"][];
      metric: "online_followers";
      note: string;
      platform: "instagram";
      success: true;
    };
    InstagramPublishingLimitDto: {
      quotaDurationSeconds: number;
      quotaTotal: number;
      quotaUsage: number;
    };
    InstagramStoryInsightMetricsDto: {
      exits: number;
      follows: number;
      navigation: number;
      profileVisits: number;
      reach: number;
      replies: number;
      reposts: number | null;
      shares: number;
      swipesForward: number;
      tapsBack: number;
      tapsForward: number;
      totalInteractions: number;
      views: number;
    };
    InstagramStoryInsightsDataDto: {
      metrics: components['schemas']["InstagramStoryInsightMetricsDto"];
      source: "live" | "cached" | "unavailable";
    };
    InstagramStoryInsightsResponseDto: {
      data: components['schemas']["InstagramStoryInsightsDataDto"];
    };
    InstagramTaggedMediaDto: {
      caption: string | null;
      commentsCount: number | null;
      id: string;
      likeCount: number | null;
      mediaProductType: string | null;
      mediaType: string | null;
      mediaUrl: string | null;
      permalink: string | null;
      thumbnailUrl: string | null;
      timestamp: string | null;
      username: string | null;
    };
    InstagramTaggedMediaPageDto: {
      data: components['schemas']["InstagramTaggedMediaDto"][];
      nextCursor: string | null;
    };
    InstallAutomationTemplateRequestDto: {
      inputs?: Record<string, unknown>;
      status?: "paused";
      targets?: Record<string, unknown>[];
    };
    InstallTrackingSiteWithTagManagerDto: {
      storeAccountId: string;
      tagManagerContainer: string;
    };
    InvitationCreateResultDto: {
      createdAt: string;
      deliveryStatus: "sent" | "not_configured";
      email: string;
      expiresAt: string;
      id: string;
      invitedByUserId: string;
      role: "owner" | "admin" | "billing_admin" | "member" | "read_only";
    };
    InvitationDto: {
      createdAt: string;
      email: string;
      expiresAt: string;
      id: string;
      invitedByUserId: string;
      role: "owner" | "admin" | "billing_admin" | "member" | "read_only";
    };
    InvitationListDto: {
      data: components['schemas']["InvitationDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    InviteTokenCreatedDto: {
      expiresAt: string;
      inviteUrl: string;
      invitedProfileIds: string[];
      scope: "all" | "profiles";
      token: string;
    };
    KlaviyoCredentialsRequestDto: {
      apiKey: string;
      name?: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    KlaviyoCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      klaviyoAccountId: string;
      redirectUrl?: string;
      testAccount: boolean;
    };
    KommoCredentialsRequestDto: {
      accessToken: string;
      profileId: string;
      subdomain: string;
    };
    LeadCountResponseDto: {
      counts: components['schemas']["LeadCountsDto"];
      status: string;
      total: number;
    };
    LeadCountsDto: {
      contacted: number;
      converted: number;
      disqualified: number;
      new: number;
      qualified: number;
      unreachable: number;
    };
    LegacyValidatePostDto: components['schemas']["GenericValidatePostDto"] | components['schemas']["PinterestValidatePostDto"];
    LegacyValidatePostRequestDto: components['schemas']["LegacyValidatePostDto"] | components['schemas']["CreateLikeValidatePostDto"];
    LegacyValidatePostResponseDto: {
      issues: components['schemas']["ValidationIssueDto"][];
      valid: boolean;
    };
    LineConnectResponseDto: {
      account: components['schemas']["ConnectedMessagingAccountDto"];
      message: string;
      nextSteps: string[];
      redirectUrl?: string;
      webhook: components['schemas']["LineWebhookDto"];
    };
    LineCredentialsRequestDto: {
      channelId: string;
      channelSecret: string;
      redirect_url?: string;
      state: string;
    };
    LineWebhookDto: {
      active: boolean | null;
      configured: boolean;
      detail?: string;
      previousUrl?: string;
      testSucceeded: boolean;
      url: string;
    };
    LinkTrackingSiteAdAccountDto: {
      accountId: string;
      adAccountId: string | null;
      destinationId?: string;
      eventNames?: string[] | null;
      eventValues?: Record<string, {
        amount?: number;
        currency?: string;
        mode: "original" | "fixed" | "percent";
      }> | null;
      newDestination?: boolean;
      profileId: string;
      replaceRuleId?: string;
      siteIds?: string[] | null;
      sources?: Array<"api" | "relay" | "hubspot" | "meta_leads" | "google_leads" | "linkedin_leads" | "tiktok_leads" | "shopify" | "woocommerce" | "stripe" | "paddle" | "whop" | "chargebee" | "web" | "salesforce" | "gohighlevel" | "postback" | "form_leads" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24"> | null;
      webEventNames?: string[] | null;
    };
    LinkTrackingSiteAdAccountResponseDto: {
      destination: components['schemas']["TrackingAdAccountDestinationDto"];
      ruleId: string;
    };
    LinkWhatsAppCatalogDto: {
      accountId: string;
      catalogAccountId?: string;
      catalogId: string;
    };
    LinkedInAccountMetadataDto: {
      organizationInfo?: components['schemas']["LinkedInAccountVanityDataDto"];
      profileData: components['schemas']["LinkedInAccountProfileDataDto"];
    };
    LinkedInAccountProfileDataDto: {
      bio: string | null;
      extraData?: components['schemas']["LinkedInAccountVanityDataDto"];
    };
    LinkedInAccountVanityDataDto: {
      vanityName: string;
    };
    LinkedInAdForecastRangeDto: {
      highEnd: number;
      lowEnd: number;
    };
    LinkedInAggregateAnalyticsDailyResponseDto: {
      accountId: string;
      accountType: "personal";
      aggregation: "DAILY";
      analytics: components['schemas']["LinkedInAggregateDailyMetricsDto"];
      dateRange: components['schemas']["LinkedInAnalyticsDateRangeDto"] | null;
      lastUpdated: string;
      note: string;
      platform: "linkedin";
      skippedMetrics?: string[];
      username: string;
    };
    LinkedInAggregateAnalyticsTotalResponseDto: {
      accountId: string;
      accountType: "personal";
      aggregation: "TOTAL";
      analytics: components['schemas']["LinkedInAggregateTotalMetricsDto"];
      dateRange: components['schemas']["LinkedInAnalyticsDateRangeDto"] | null;
      lastUpdated: string;
      note: string;
      platform: "linkedin";
      skippedMetrics?: string[];
      username: string;
    };
    LinkedInAggregateDailyMetricsDto: {
      comments?: components['schemas']["LinkedInDailyAnalyticsPointDto"][];
      impressions?: components['schemas']["LinkedInDailyAnalyticsPointDto"][];
      reactions?: components['schemas']["LinkedInDailyAnalyticsPointDto"][];
      saves?: components['schemas']["LinkedInDailyAnalyticsPointDto"][];
      sends?: components['schemas']["LinkedInDailyAnalyticsPointDto"][];
      shares?: components['schemas']["LinkedInDailyAnalyticsPointDto"][];
    };
    LinkedInAggregateTotalMetricsDto: {
      comments?: number;
      engagementRate?: number;
      impressions?: number;
      reach?: number;
      reactions?: number;
      saves?: number;
      sends?: number;
      shares?: number;
    };
    LinkedInAnalyticsDateRangeDto: {
      endDate: string;
      startDate: string;
    };
    LinkedInAudienceSegmentDto: {
      dimension: string;
      id: string;
      value: number;
    };
    LinkedInBidPricingDto: {
      bidLimits: components['schemas']["LinkedInMoneyPairDto"];
      dailyBudgetLimits: components['schemas']["LinkedInMoneyTripleDto"];
      suggestedBid: components['schemas']["LinkedInMoneyTripleDto"];
    };
    LinkedInBidPricingRequestDto: {
      accountId: string;
      adAccountId: string;
      bidType?: "CPM" | "CPC" | "CPV";
      campaignType?: "TEXT_AD" | "SPONSORED_UPDATES" | "SPONSORED_INMAILS";
      currency?: string;
      dailyBudget?: number;
      matchType?: "EXACT" | "AUDIENCE_EXPANDED";
      objectiveType?: string;
      optimizationTargetType?: string;
      spec: components['schemas']["AdTargetingSpecDto"];
    };
    LinkedInBidPricingResponseDto: {
      available: boolean;
      pricing?: components['schemas']["LinkedInBidPricingDto"] | null;
    };
    LinkedInCompetingBidDto: {
      amount: number;
      bidType: "CPM" | "CPC" | "CPV";
    };
    LinkedInDailyAnalyticsPointDto: {
      count: number;
      date: string;
    };
    LinkedInDemographicsDto: {
      company_size?: components['schemas']["LinkedInAudienceSegmentDto"][];
      country?: components['schemas']["LinkedInAudienceSegmentDto"][];
      function?: components['schemas']["LinkedInAudienceSegmentDto"][];
      industry?: components['schemas']["LinkedInAudienceSegmentDto"][];
      region?: components['schemas']["LinkedInAudienceSegmentDto"][];
      seniority?: components['schemas']["LinkedInAudienceSegmentDto"][];
    };
    LinkedInDemographicsResponseDto: {
      accountId: string;
      demographics: components['schemas']["LinkedInDemographicsDto"];
      metric: "follower_demographics";
      note: string;
      platform: "linkedin";
      success: true;
    };
    LinkedInMentionResponseDto: {
      displayName: string;
      mentionFormat: string;
      type: "person" | "organization";
      urn: string;
      vanityName?: string;
      warning?: string;
    };
    LinkedInMoneyAmountDto: {
      amount: string;
      currencyCode: string;
    };
    LinkedInMoneyPairDto: {
      max: components['schemas']["LinkedInMoneyAmountDto"];
      min: components['schemas']["LinkedInMoneyAmountDto"];
    };
    LinkedInMoneyTripleDto: {
      default: components['schemas']["LinkedInMoneyAmountDto"];
      max: components['schemas']["LinkedInMoneyAmountDto"];
      min: components['schemas']["LinkedInMoneyAmountDto"];
    };
    LinkedInOrganizationAggregateAnalyticsResponseDto: {
      accountId: string;
      breakdown?: string;
      dataDelay: "LinkedIn organization analytics may be delayed by up to 48 hours.";
      dateRange: components['schemas']["LinkedInOrganizationAnalyticsDateRangeDto"];
      metricType: "time_series" | "total_value";
      metrics: Record<string, components['schemas']["LinkedInOrganizationAnalyticsMetricDto"]>;
      platform: "linkedin";
      success: true;
      unavailableMetrics?: components['schemas']["LinkedInOrganizationUnavailableMetricDto"][];
    };
    LinkedInOrganizationAnalyticsDateRangeDto: {
      since: string;
      until: string;
    };
    LinkedInOrganizationAnalyticsMetricDto: {
      breakdowns?: {
        dimension?: string;
        value?: number;
      }[];
      currency?: string | null;
      total: number;
      unit?: "micro_amount" | "unspecified";
      values?: components['schemas']["LinkedInOrganizationAnalyticsValueDto"][];
    };
    LinkedInOrganizationAnalyticsValueDto: {
      date: string;
      value: number;
    };
    LinkedInOrganizationDto: {
      id: string;
      localizedName: string;
      name: string;
      vanityName?: string;
    };
    LinkedInOrganizationLookupResponseDto: {
      followerCount: number | null;
      id: string;
      logoUrl?: string | null;
      name: string;
      urn: string;
      vanityName: string | null;
      websiteUrl?: string | null;
    };
    LinkedInOrganizationSelectionAccountDto: {
      accountId: string;
      accountType: "personal" | "organization";
      displayName: string;
      isActive: boolean;
      platform: "linkedin";
      profilePicture?: string;
      username: string;
    };
    LinkedInOrganizationSelectionDetailsDto: {
      description?: string;
      id: string;
      industry?: string;
      logoUrl?: string;
      vanityName?: string;
      website?: string;
    };
    LinkedInOrganizationSelectionListResponseDto: {
      organizations: components['schemas']["LinkedInOrganizationSelectionDetailsDto"][];
    };
    LinkedInOrganizationSelectionRequestDto: {
      accountType: "personal" | "organization";
      profileId: string;
      redirect_url?: string;
      selectedOrganization?: components['schemas']["LinkedInSelectedOrganizationDto"];
      tempToken: string;
      userProfile: components['schemas']["LinkedInOrganizationSelectionUserProfileDto"];
    };
    LinkedInOrganizationSelectionResponseDto: {
      account: components['schemas']["LinkedInOrganizationSelectionAccountDto"];
      message: string;
      redirect_url?: string;
    };
    LinkedInOrganizationSelectionUserProfileDto: {
      displayName: string;
      id: string;
      profilePicture?: string;
      username: string;
    };
    LinkedInOrganizationUnavailableMetricDto: {
      message: string;
      metric: "impressions" | "unique_impressions" | "clicks" | "likes" | "comments" | "shares" | "engagement_rate" | "organic_followers_gained" | "paid_followers_gained" | "page_views_total" | "page_views_overview" | "page_views_careers" | "page_views_jobs" | "page_views_life" | "followers_gained" | "followers_lost";
      reason: "permission_missing" | "unsupported_metric" | "no_data" | "unreadable_value" | "upstream_error";
    };
    LinkedInOrganizationUpdateRequestDto: {
      accountType: "personal" | "organization";
      selectedOrganization?: components['schemas']["LinkedInOrganizationUpdateSelectionDto"];
    };
    LinkedInOrganizationUpdateResponseDto: {
      accountName: string;
      accountType: "personal" | "organization";
      message: string;
    };
    LinkedInOrganizationUpdateSelectionDto: {
      id?: string;
      logoUrl?: string;
      name?: string;
      urn?: string;
      vanityName?: string;
    };
    LinkedInOrganizationsResponseDto: {
      organizations: components['schemas']["LinkedInOrganizationDto"][];
    };
    LinkedInPostAnalyticsMetricsDto: {
      clicks?: number;
      comments?: number;
      engagementRate?: number;
      impressions?: number;
      likes?: number;
      reach?: number;
      saves?: number;
      sends?: number;
      shares?: number;
      views?: number;
    };
    LinkedInPostAnalyticsResponseDto: {
      accountId: string;
      accountType: "personal" | "organization";
      analytics: components['schemas']["LinkedInPostAnalyticsMetricsDto"];
      lastUpdated: string;
      platform: "linkedin";
      postUrn: string;
      username: string;
    };
    LinkedInPostReactionDto: {
      from: components['schemas']["LinkedInReactionFromDto"];
      reactedAt: string;
      reactionLabel: string;
      reactionType: "LIKE" | "PRAISE" | "EMPATHY" | "INTEREST" | "APPRECIATION" | "ENTERTAINMENT";
    };
    LinkedInPostReactionsResponseDto: {
      accountId: string;
      accountType: "organization";
      lastUpdated: string;
      pagination: components['schemas']["LinkedInReactionsPaginationDto"];
      platform: "linkedin";
      postUrn: string;
      reactions: components['schemas']["LinkedInPostReactionDto"][];
      username: string;
    };
    LinkedInReactionFromDto: {
      headline?: string;
      name?: string;
      profilePicture?: string;
      profileUrl?: string;
      urn: string;
      username?: string;
    };
    LinkedInReactionsPaginationDto: {
      cursor?: string;
      hasMore: boolean;
      total?: number;
    };
    LinkedInSelectedOrganizationDto: {
      id: string;
      logoUrl?: string;
      name: string;
      urn: string;
      vanityName?: string;
    };
    LinkedInSupplyForecastPointDto: {
      adForecastRange: components['schemas']["LinkedInAdForecastRangeDto"];
      timestamp: number;
      value: number;
    };
    LinkedInSupplyForecastRequestDto: {
      accountId: string;
      adAccountId: string;
      campaignType?: "SPONSORED_UPDATES" | "SPONSORED_INMAILS" | "DYNAMIC";
      competingBid?: components['schemas']["LinkedInCompetingBidDto"];
      connectedTelevisionOnly?: boolean;
      currency?: string;
      dailyBudget?: number;
      enableAudienceExpansion?: boolean;
      enableAudienceNetwork?: boolean;
      objectiveType?: string;
      optimizationTarget?: string;
      spec: components['schemas']["AdTargetingSpecDto"];
      timeRangeEnd: number;
      timeRangeStart: number;
      totalBudget?: number;
    };
    LinkedInSupplyForecastResponseDto: {
      available: boolean;
      forecast?: components['schemas']["LinkedInSupplyForecastSeriesDto"][];
    };
    LinkedInSupplyForecastSeriesDto: {
      granularity: "DAILY" | "SEVEN_DAY" | "THIRTY_DAY" | "CUSTOM";
      metricType: string;
      timeSeries: components['schemas']["LinkedInSupplyForecastPointDto"][];
    };
    ListAdAudiencesResponseDto: {
      audiences: components['schemas']["AdAudienceDto"][];
      paging: components['schemas']["AdAudiencesPagingDto"];
    };
    ListAdCreativesResponseDto: {
      adAccountId: string;
      data: Record<string, unknown>[];
      paging: components['schemas']["AdCreativesPagingDto"];
    };
    ListAdImagesResponseDto: {
      adAccountId: string;
      data: Record<string, unknown>[];
      paging: components['schemas']["AdImagesPagingDto"];
    };
    ListAdLeadFormsResponseDto: {
      forms: Record<string, unknown>[];
      pagination: components['schemas']["AdLeadFormsPaginationDto"];
    };
    ListAdValueRuleSetsResponseDto: {
      adAccountId: string;
      data: components['schemas']["AdValueRuleSetDto"][];
      paging: components['schemas']["AdValueRuleSetsPagingDto"];
    };
    ListAdVideosResponseDto: {
      adAccountId: string;
      data: Record<string, unknown>[];
      paging: components['schemas']["AdVideosPagingDto"];
    };
    ListAdvertiserDefinedEventsResponseDto: {
      events: components['schemas']["AdvertiserDefinedEventDto"][];
      platform: "pinterestads";
    };
    ListAgentSkillsResponseDto: {
      skills: components['schemas']["AgentSkillSummaryDto"][];
    };
    ListChangelogResponseDto: {
      entries: components['schemas']["ApiChangelogEntryDto"][];
      nextCursor: string | null;
    };
    ListContentAssetsResponseDto: {
      assets: components['schemas']["ContentAssetDto"][];
      total: number;
    };
    ListConversionDestinationsResponseDto: {
      destinations: components['schemas']["ConversionDestination"][];
      platform: "metaads" | "googleads" | "linkedinads" | "tiktokads" | "xads" | "openaiads" | "klaviyo" | "mailchimp" | "attentive" | "impact" | "awin" | "taboolaads" | "outbrainads" | "tradedeskads" | "campaignmanager360" | "amazonads" | "redditads" | "snapchatads" | "microsoftads" | "customendpoint" | "spotifyads" | "quoraads" | "nextdoorads" | "criteoads" | "adrollads" | "applovinads" | "pinterestads";
    };
    ListCustomConversionsResponseDto: {
      adAccountId: string;
      data: components['schemas']["CustomConversionDto"][];
      paging: components['schemas']["CustomConversionsPagingDto"];
    };
    ListEventDestinationsResponseDto: {
      destinations: components['schemas']["ForwardingRuleDto"][];
    };
    ListEventNamesResponseDto: {
      names: components['schemas']["EventNameCountDto"][];
    };
    ListEventsResponseDto: {
      events: components['schemas']["ListedEventDto"][];
      nextCursor: string | null;
    };
    ListExternalPostsResponseDto: {
      pagination: components['schemas']["ExternalPostsPaginationDto"];
      posts: components['schemas']["AccountExternalPostDto"][];
    };
    ListForwardingRulesResponseDto: {
      forwardingRules: components['schemas']["ForwardingRuleDto"][];
    };
    ListMetaLeadsResponseDto: {
      leads: components['schemas']["MetaLeadDto"][];
      pagination: components['schemas']["MetaLeadsPaginationDto"];
    };
    ListOperationsResponseDto: {
      data: components['schemas']["CatalogOperationDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    ListPostTemplatesResponseDto: {
      templates: components['schemas']["PostTemplateDto"][];
      total: number;
    };
    ListRssFeedItemsResponseDto: {
      items: components['schemas']["RssFeedItemDto"][];
    };
    ListRssFeedsResponseDto: {
      feeds: components['schemas']["RssFeedDto"][];
    };
    ListSmsOptOutsResponseDto: {
      count: number;
      optOuts: components['schemas']["SmsOptOutItemDto"][];
    };
    ListTagManagerContainersResponseDto: {
      containers: components['schemas']["TagManagerContainerDto"][];
    };
    ListTrackingLinksResponseDto: {
      links: components['schemas']["TrackingLinkDto"][];
      pagination: components['schemas']["TrackingPaginationDto"];
    };
    ListTrackingSitesResponseDto: {
      pagination: components['schemas']["TrackingPaginationDto"];
      sites: components['schemas']["TrackingSiteDto"][];
    };
    ListTrackingTagSharedAccountsResponseDto: {
      platform: "metaads" | "pinterestads" | "tiktokads" | "xads";
      sharedAccounts: components['schemas']["TrackingTagSharedAccountDto"][];
    };
    ListTrackingTagsResponseDto: {
      paging: components['schemas']["TrackingTagsPagingDto"];
      platform: "metaads" | "pinterestads" | "tiktokads" | "xads";
      tags: components['schemas']["TrackingTagDto"][];
    };
    ListUsersResponseDto: {
      currentUserId?: string;
      users?: components['schemas']["ListWorkspaceUserDto"][];
    };
    ListWhatsAppSandboxSessionsResponseDto: {
      sandboxNumber: string | null;
      sessions: components['schemas']["WhatsAppSandboxSessionDto"][];
    };
    ListWorkspaceUserDto: {
      _id?: string;
      email?: string;
      isRoot?: boolean;
      lastLoginAt?: string;
      name?: string;
      profileAccess?: string[];
      role?: string;
    };
    ListWorkspacesResponseDto: {
      pagination: components['schemas']["WorkspacePaginationDto"];
      workspaces: components['schemas']["WorkspaceDto"][];
    };
    ListedEventDto: {
      actionSource: string | null;
      ad: Record<string, unknown> | null;
      campaign: components['schemas']["StoredEventCampaignDto"] | null;
      clickIds: components['schemas']["StoredEventClickIdsDto"];
      counted: boolean;
      currency: string | null;
      deliveries: components['schemas']["StoredEventDeliverySummaryDto"][];
      destinationsSent: number;
      eventId: string;
      eventName: string;
      eventTime: string;
      hasEmail: boolean;
      hasExternalId: boolean;
      hasPhone: boolean;
      pairedEventId: string | null;
      profileId: string;
      receivedAt: string;
      source: "api" | "relay" | "hubspot" | "meta_leads" | "google_leads" | "linkedin_leads" | "tiktok_leads" | "shopify" | "woocommerce" | "stripe" | "paddle" | "whop" | "chargebee" | "web" | "salesforce" | "gohighlevel" | "postback" | "form_leads" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24";
      sourceUrl: string | null;
      utm: components['schemas']["EventUtmDto"];
      value: number | null;
      zrn: string | null;
    };
    LiveAdSetDto: {
      adSetName: string | null;
      bidAmount: number | null;
      bidStrategy: string | null;
      billingEvent: string | null;
      budget: components['schemas']["LiveBudgetDto"] | null;
      budgetRemaining: number | null;
      configuredStatus: string | null;
      dailyBudget: number | null;
      lifetimeBudget: number | null;
      optimizationGoal: string | null;
      platformAdSetId: string;
      platformAdSetStatus: string | null;
      platformCampaignId: string | null;
    };
    LiveBudgetDto: {
      amount: number;
      type: "daily" | "lifetime";
    };
    LiveCampaignDto: {
      bidStrategy: string | null;
      budget: components['schemas']["LiveBudgetDto"] | null;
      budgetRemaining: number | null;
      campaignName: string | null;
      configuredStatus: string | null;
      dailyBudget: number | null;
      lifetimeBudget: number | null;
      platformCampaignId: string | null;
      platformCampaignStatus: string | null;
      spendCap: number | null;
    };
    LiveEntitiesDto: {
      accountId: string;
      adAccountId: string;
      adSets?: components['schemas']["LiveAdSetDto"][];
      campaigns?: components['schemas']["LiveCampaignDto"][];
      currency: string;
      paging: components['schemas']["LiveEntityPagingDto"];
      platform: "facebook";
      readAt: string;
    };
    LiveEntityPagingDto: {
      adSets?: components['schemas']["MetaReadPagingDto"];
      campaigns?: components['schemas']["MetaReadPagingDto"];
    };
    LogFacetCountsDto: {
      account: Record<string, number>;
      accountTotal: number;
      apiKey: Record<string, number>;
      apiKeyTotal: number;
      error: Record<string, number>;
      errorTotal: number;
      platform: Record<string, number>;
      route: Record<string, number>;
      routeTotal: number;
      status: Record<string, number>;
      statusCode: Record<string, number>;
      type: Record<string, number>;
    };
    LogFacetsDto: {
      accountLabels: Record<string, string>;
      apiKeyLabels: Record<string, string>;
      facets: components['schemas']["LogFacetCountsDto"];
    };
    LogHistogramBucketDto: {
      bucket: string;
      errors: number;
      total: number;
    };
    LogHistogramDto: {
      buckets: components['schemas']["LogHistogramBucketDto"][];
    };
    LoginDto: {
      email: string;
      password: string;
    };
    LoginTwoFactorChallengeDto: {
      challengeToken: string;
      expiresAt: string;
      methods: Array<"totp" | "recovery_code">;
      twoFactorRequired: true;
    };
    LtvCohortDto: {
      channel: string;
      cohort: string;
      currency: string;
      customers: number;
      revenue: components['schemas']["LtvRevenueDto"];
    };
    LtvCohortsResponseDto: {
      cohorts: components['schemas']["LtvCohortDto"][];
      fromMonth: string;
      toMonth: string;
    };
    LtvRevenueDto: {
      m0: number;
      m1: number;
      m12: number;
      m3: number;
      m6: number;
    };
    MailchimpCredentialsRequestDto: {
      apiKey: string;
      name?: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    MailchimpCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      mailchimpAccountId: string;
      redirectUrl?: string;
    };
    MarkInboxConversationReadRequestDto: {
      accountId: string;
    };
    MarkInboxConversationReadResponseDto: {
      markedCount?: number;
      success?: boolean;
    };
    MeAiProviderFallbackResponseDto: {
      workspaceFallback: boolean;
    };
    MeAiProviderKeyResponseDto: {
      configured: boolean;
      provider: string;
    };
    MeAiProvidersResponseDto: {
      canManage: boolean;
      providers?: {
        anthropic: boolean;
        google: boolean;
        groq: boolean;
        mistral: boolean;
        openai: boolean;
        openrouter: boolean;
      };
      workspaceFallback: boolean;
    };
    MediaDto: {
      durationMs?: number | null;
      height?: number | null;
      id: string;
      kind: "image" | "video" | "document";
      mime: string;
      sizeBytes: number;
      status: "pending_upload" | "uploaded" | "processing" | "ready" | "failed";
      width?: number | null;
    };
    MediaUploadDto: {
      expiresAt: string;
      headers: Record<string, string>;
      method: "PUT";
      url: string;
    };
    MediaUploadLinkDto: {
      allowedMimeTypes: string[];
      createdAt: string;
      expiresAt: string;
      id: string;
      label: string | null;
      maxBytes: number;
      mediaId: string | null;
      profileId: string | null;
      status: "pending" | "uploaded" | "expired";
      tokenPrefix: string;
      uploadedAt: string | null;
    };
    MessengerContactDto: {
      gender: string | null;
      locale: string | null;
      timezone: number | null;
    };
    MessengerContactResponseDto: {
      data: components['schemas']["MessengerContactDto"];
    };
    MessengerGetStartedDto: {
      payload: string;
    };
    MessengerGetStartedResponseDto: {
      data: components['schemas']["MessengerGetStartedDto"] | null;
    };
    MessengerGreetingDto: {
      locale: string;
      text: string;
    };
    MessengerGreetingResponseDto: {
      data: components['schemas']["MessengerGreetingDto"][];
    };
    MessengerIceBreakerDto: {
      payload: string;
      question: string;
    };
    MessengerIceBreakerLocaleDto: {
      call_to_actions: components['schemas']["MessengerIceBreakerDto"][];
      locale: string;
    };
    MessengerIceBreakersResponseDto: {
      data: components['schemas']["MessengerIceBreakerLocaleDto"][];
    };
    MessengerProfileUpdatedDto: {
      success: boolean;
    };
    MetaAccountHealthDto: {
      adAccountId: string;
      blockers: components['schemas']["AdAccountHealthBlockerDto"][];
      checkedAt: string;
      checks: components['schemas']["AdAccountHealthCheckDto"][];
      ready: boolean;
      status: "ok" | "attention" | "blocked";
    };
    MetaAdLeadFormPlatformDataDto: {
      followUpActionUrl?: string;
      isOptimizedForQuality?: boolean;
      locale?: string;
      privacyPolicyLinkText?: string;
      questions: components['schemas']["AdLeadFormQuestionDto"][];
      thankYouBody?: string;
      thankYouButtonText?: string;
      thankYouButtonType?: string;
      thankYouTitle?: string;
      thankYouWebsiteUrl?: string;
    };
    MetaAdReviewFeedbackDto: {
      global?: Record<string, string>;
      placementSpecific?: Record<string, Record<string, string>>;
      reasons: string[];
    };
    MetaAdsAuthorizationDto: {
      connectionPurpose?: "meta_ads";
      displayName: string | null;
      id: string;
      profileId: string;
      status: "active" | "reconnect_required" | "disconnected" | "error";
      username: string | null;
    };
    MetaAdsAuthorizationsResponseDto: {
      accounts: components['schemas']["MetaAdsAuthorizationDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    MetaAdsBindingDto: {
      accountId: string;
      adAccountId: string;
      adAccountName: string;
      createdAt: string;
      id: string;
      profileId: string;
      sourceAccountName: string;
      status: "active" | "reconnect_required" | "disconnected" | "error";
      updatedAt: string;
    };
    MetaAdsBindingsResponseDto: {
      bindings: components['schemas']["MetaAdsBindingDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    MetaApplicationDto: {
      id: string;
      name: string;
      storeUrls: Record<string, unknown>;
      supportedPlatforms: string[];
    };
    MetaApplicationListDto: {
      applications: components['schemas']["MetaApplicationDto"][];
    };
    MetaAssignedUserDto: {
      id: string;
      name: string;
      tasks: string[];
    };
    MetaAssignedUserListDto: {
      adAccountId: string;
      businessId: string;
      users: components['schemas']["MetaAssignedUserDto"][];
    };
    MetaAuditDatasetDto: {
      automaticMatching: boolean;
      automaticMatchingKeys: string[];
      firstPartyCookies: boolean | null;
      id: string;
      lastFiredAt: string | null;
      name: string;
    };
    MetaAuditDatasetRefDto: {
      id: string;
      lastFiredAt: string | null;
      name: string;
    };
    MetaAuditDayDto: {
      count: number;
      date: string;
    };
    MetaAuditEventDto: {
      daily: components['schemas']["MetaAuditDayDto"][];
      dedup: Record<string, unknown>[];
      diagnostics: Record<string, unknown>[];
      last24Hours: number;
      last7Days: number;
      lastSeenHour: string | null;
      matchKeys: components['schemas']["MetaAuditMatchKeyDto"][];
      matchQuality: number | null;
      name: string;
      serverSharePct: number | null;
    };
    MetaAuditFindingDto: {
      detail: string;
      eventName?: string;
      fix: components['schemas']["MetaAuditFixDto"];
      id: string;
      severity: "high" | "medium" | "low";
      title: string;
    };
    MetaAuditFixDto: {
      by: "you" | "meta";
      label: string;
      steps: string[];
      url?: string;
    };
    MetaAuditMatchKeyDto: {
      coveragePct: number;
      key: string;
    };
    MetaAuditUnavailableDto: {
      id: string;
      reason: string;
    };
    MetaAuditWindowDto: {
      from: string;
      to: string;
    };
    MetaBusinessDto: {
      createdTime: string;
      id: string;
      name: string;
      verificationStatus: string;
    };
    MetaBusinessRefDto: {
      id: string;
      name: string;
    };
    MetaBusinessUserDto: {
      email?: string;
      id: string;
      name: string;
      role: string;
    };
    MetaBusinessUserListDto: {
      businessId: string;
      systemUsers: components['schemas']["MetaBusinessUserDto"][];
      users: components['schemas']["MetaBusinessUserDto"][];
    };
    MetaBusinessesPagingDto: {
      after: string | null;
    };
    MetaBusinessesResponseDto: {
      data: components['schemas']["MetaBusinessDto"][];
      paging: components['schemas']["MetaBusinessesPagingDto"];
    };
    MetaCommentAuthorDto: {
      id?: string;
      isOwner: boolean;
      name: string | null;
      picture: string | null;
      verifiedType: string | null;
    };
    MetaCommentMetaDto: {
      accountId: string;
      lastUpdated: string;
      platform: "facebook" | "instagram";
      postId: string;
      subreddit: string | null;
    };
    MetaCommentVisibilityResponseDto: {
      commentId: string;
      hidden: boolean;
      platform: "facebook" | "instagram";
      status: "success";
    };
    MetaControlSuccessDto: {
      success: boolean;
    };
    MetaConversionAuditDto: {
      accountId: string;
      adAccountId: string;
      checkedAt: string;
      dataset: components['schemas']["MetaAuditDatasetDto"] | null;
      datasets: components['schemas']["MetaAuditDatasetRefDto"][];
      events: components['schemas']["MetaAuditEventDto"][];
      findings: components['schemas']["MetaAuditFindingDto"][];
      unavailable: components['schemas']["MetaAuditUnavailableDto"][];
      window: components['schemas']["MetaAuditWindowDto"];
    };
    MetaCreativeTestCellDto: {
      adSetIds: string[];
      campaignIds: string[];
      id: string;
      name: string;
      treatmentPercentage: number;
    };
    MetaCreativeTestCellInputDto: {
      adId?: string;
      adSetIds?: string[];
      campaignIds?: string[];
      creativeId?: string;
      name: string;
      treatmentPercentage?: number;
    };
    MetaCreativeTestCreatedCellDto: {
      adId: string | null;
      adSetIds: string[];
      campaignIds: string[];
      creativeId: string | null;
      name: string;
      treatmentPercentage: number;
    };
    MetaCreativeTestResponseDto: {
      canceledTime: string | null;
      cells: components['schemas']["MetaCreativeTestCellDto"][];
      cooldownStartTime: string | null;
      description: string | null;
      endTime: string | null;
      id: string;
      name: string;
      observationEndTime: string | null;
      startTime: string | null;
      status: "SCHEDULED" | "ACTIVE" | "COMPLETED" | "CANCELED";
      type: string;
      winner: components['schemas']["MetaCreativeTestWinnerDto"] | null;
    };
    MetaCreativeTestWinnerDto: {
      cellId: string;
      cellName: string | null;
      confidence: number | null;
    };
    MetaInboxCommentDto: {
      canDelete: boolean;
      canHide: boolean;
      canLike: boolean;
      canReply: boolean;
      cid: string | null;
      createdTime: string | null;
      from: components['schemas']["MetaCommentAuthorDto"];
      id: string;
      isHidden: boolean | null;
      isLiked: boolean | null;
      likeCount: number | null;
      likeUri: string | null;
      message: string | null;
      parentId: string | null;
      platform: "facebook" | "instagram";
      replies: Record<string, unknown>[];
      replyCount: number | null;
      rootCid: string | null;
      rootUri: string | null;
      url: string | null;
    };
    MetaInboxCommentsResponseDto: {
      comments: components['schemas']["MetaInboxCommentDto"][];
      meta: components['schemas']["MetaCommentMetaDto"];
      pagination: components['schemas']["YoutubeCommentPaginationDto"];
      status: "success";
    };
    MetaInstagramRefDto: {
      id: string;
      username: string;
    };
    MetaIosFourteenLimitsDto: {
      campaignGroupLimit: number | null;
      campaignGroupLimitsDetails: Record<string, unknown>[];
      campaignLimit: number | null;
    };
    MetaIosFourteenLimitsResponseDto: {
      limits: components['schemas']["MetaIosFourteenLimitsDto"];
    };
    MetaLeadDto: {
      accountId: string | null;
      adId: string | null;
      adsetId: string | null;
      attribution: Record<string, unknown> | null;
      campaignId: string | null;
      contentNotRetained?: boolean;
      createdTime: string | null;
      currency: string | null;
      fieldData: components['schemas']["MetaLeadFieldDataDto"][];
      fields: Record<string, string>;
      formId: string;
      formName: string | null;
      id: string;
      isOrganic: boolean;
      leadgenId: string;
      platform: "meta" | "web";
      status: "new" | "contacted" | "unreachable" | "qualified" | "converted" | "disqualified";
      statusChangedAt: string | null;
      value: number | null;
    };
    MetaLeadFieldDataDto: {
      name: string;
      values: string[];
    };
    MetaLeadsPaginationDto: {
      cursor: string | null;
      hasMore: boolean;
    };
    MetaPageOwnershipDto: {
      business: components['schemas']["MetaBusinessRefDto"] | null;
      id: string;
      instagramBusinessAccount: components['schemas']["MetaInstagramRefDto"] | null;
      name: string;
    };
    MetaPagePartnerAlreadySharedDto: {
      alreadyShared: boolean;
      page: components['schemas']["MetaPageOwnershipDto"];
      partner: components['schemas']["MetaPartnerGrantDto"];
    };
    MetaPagePartnerDto: {
      businessId: string;
      name: string;
      permittedTasks: string[];
    };
    MetaPagePartnerRevokedDto: {
      businessId: string;
      pageId: string;
      revoked: boolean;
    };
    MetaPagePartnerSharedDto: {
      page: components['schemas']["MetaPageOwnershipDto"];
      partner: components['schemas']["MetaPartnerGrantDto"];
    };
    MetaPagePartnersDto: {
      page: components['schemas']["MetaPageOwnershipDto"];
      partners: components['schemas']["MetaPagePartnerDto"][];
    };
    MetaPartnerGrantDto: {
      businessId: string;
      permittedTasks: string[];
    };
    MetaReadPagingDto: {
      after: string | null;
    };
    MetaSavedAudienceDto: {
      approximateCountLowerBound: number | null;
      approximateCountUpperBound: number | null;
      createdAt: string | null;
      description: string | null;
      id: string;
      name: string | null;
      runStatus: string | null;
      sentenceLines: Record<string, unknown>[];
      targeting: Record<string, unknown> | null;
      updatedAt: string | null;
    };
    MetaSavedAudienceListDto: {
      adAccountId: string;
      data: components['schemas']["MetaSavedAudienceDto"][];
      paging: components['schemas']["MetaReadPagingDto"];
    };
    MetaSavedAudienceResponseDto: {
      adAccountId: string;
      savedAudience: components['schemas']["MetaSavedAudienceDto"];
    };
    MetaTargetingNodeDto: {
      audienceSizeLowerBound?: number;
      audienceSizeUpperBound?: number;
      description?: string;
      id: string | null;
      name: string;
      nodeId: string;
      parentNodeId: string | null;
      path: string[];
      selectable: boolean;
      type: string | null;
    };
    MetaTargetingTreeDto: {
      adAccountId: string;
      nodes: components['schemas']["MetaTargetingNodeDto"][];
    };
    MetaTestLeadCreatedDto: {
      id: string;
    };
    MetaTestLeadDisclaimerResponseDto: {
      checkboxKey: string;
      isChecked: "true" | "false";
    };
    MetaVideoStatusDto: {
      error: string | null;
      id: string;
      platformStatus: string | null;
      processingProgress: number | null;
      status: "processing" | "ready" | "error";
      thumbnailUrl: string | null;
    };
    MetaVideoStatusResponseDto: {
      adAccountId: string;
      video: components['schemas']["MetaVideoStatusDto"];
    };
    MetricsCatalogResponseDto: {
      data: components['schemas']["CatalogEntityDto"][];
      pagination: components['schemas']["PlatformQueryPaginationDto"];
    };
    MetricsMetaDto: {
      fromDate: string;
      stale: boolean;
      staleSince: string | null;
      toDate: string;
    };
    MicrosoftAdminConsentDto: {
      adminConsentUrl: string;
    };
    MicrosoftAdminConsentResponseDto: {
      data: components['schemas']["MicrosoftAdminConsentDto"];
    };
    MoveAccountToProfileDto: {
      profileId: string;
    };
    MoveAccountToProfileResultDto: {
      message: string;
      profileId: string;
    };
    MoveWhatsAppNumberToProfileDto: {
      profileId: string;
    };
    MoveWhatsAppNumberToProfileResponseDto: {
      message: string;
      movedPlatforms?: string[];
      profileId: string;
    };
    MutateAdAudienceResponseDto: {
      audience: components['schemas']["AdAudienceDto"];
      message: string;
    };
    NewGmbLocationAddressDto: {
      addressLines: string[];
      administrativeArea?: string;
      languageCode?: string;
      locality?: string;
      postalCode?: string;
      regionCode: string;
    };
    NewGmbLocationPlaceDto: {
      placeId: string;
      placeName: string;
    };
    NewGmbLocationPlacesDto: {
      placeInfos?: components['schemas']["NewGmbLocationPlaceDto"][];
    };
    NewGmbLocationServiceAreaDto: {
      businessType: "CUSTOMER_LOCATION_ONLY" | "CUSTOMER_AND_BUSINESS_LOCATION";
      places?: components['schemas']["NewGmbLocationPlacesDto"];
      regionCode?: string;
    };
    NextdoorAdsCredentialsRequestDto: {
      accessToken: string;
      name?: string;
      nextdoorPixelId: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    NextdoorAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      nextdoorPixelId: string;
      redirectUrl?: string;
    };
    NotificationSettingsDto: {
      accountDisconnects: boolean;
      accountHealthChanges: boolean;
      postFailures: boolean;
      updatedAt: string | null;
    };
    OAuthAppDto: {
      accountCount: number;
      callbackOnConnectDomain: false;
      clientId: string;
      createdAt: string;
      id: string;
      label: string;
      lastCheckedAt: string | null;
      lastError: string | null;
      platform: string;
      redirectUri: string;
      scopeAreas: string[];
      status: "ok" | "unchecked" | "invalid";
    };
    OAuthAppListDto: {
      apps: components['schemas']["OAuthAppDto"][];
      pagination: components['schemas']["OAuthAppPaginationDto"];
      platforms: components['schemas']["OAuthAppPlatformDto"][];
    };
    OAuthAppPaginationDto: {
      nextCursor: string | null;
    };
    OAuthAppPlatformDto: {
      coreScopes: string[];
      platform: string;
      redirectUri: string;
      scopeAreas: string[];
    };
    OAuthAppResponseDto: {
      app: components['schemas']["OAuthAppDto"];
    };
    OAuthClientRegistrationDto: {
      client_id: string;
      client_id_issued_at: number;
      client_name: string;
      grant_types: Array<"authorization_code" | "refresh_token">;
      redirect_uris: string[];
      registration_access_token: string;
      registration_client_uri: string;
      response_types: "code"[];
      token_endpoint_auth_method: "none";
    };
    OAuthErrorDto: {
      error: string;
      error_description?: string;
    };
    OAuthTokenResponseDto: {
      access_token: string;
      expires_in: number;
      refresh_token: string;
      token_type: "Bearer";
    };
    OAuthUserInfoDto: {
      name?: string;
      sub: string;
    };
    OpenAIAdsCredentialsRequestDto: {
      apiKey: string;
      profileId: string;
      redirectUri?: string;
      redirect_url?: string;
      state?: string;
    };
    OpenAIAdsCredentialsResponseDto: {
      accountId: string;
      adAccountName: string;
      redirectUrl?: string;
    };
    OpenCliDeviceAuthResultDto: {
      deviceName: string | null;
      expiresAt: string;
      status: "pending" | "authorized" | "denied";
      userCode: string;
    };
    OpenTrackingWindowDto: {
      accountId?: string;
      postId?: string;
      requestedBy?: string;
      trackingDays?: number;
      url?: string;
    };
    OperationBodyDto: {
      required: boolean;
      schema: Record<string, unknown>;
    };
    OperationParameterDto: {
      description?: string;
      name: string;
      required: boolean;
      schema: Record<string, unknown>;
    };
    OrgConnectionDeletedDto: {
      deleted: boolean;
      mailboxAccountIds: string[];
    };
    OrgConnectionDeletedResponseDto: {
      data: components['schemas']["OrgConnectionDeletedDto"];
    };
    OrgConnectionDto: {
      adminEmail: string | null;
      allowedEmails: string[] | null;
      areas: Array<"email" | "calendar" | "files" | "contacts">;
      createdAt: string;
      domain: string | null;
      id: string;
      lastError: string | null;
      profileId: string;
      provider: "google" | "microsoft";
      setup: components['schemas']["OrgSetupDto"];
      status: "pending" | "active" | "revoked";
      tenantId: string | null;
      verifiedAt: string | null;
    };
    OrgConnectionListDto: {
      data: components['schemas']["OrgConnectionDto"][];
    };
    OrgConnectionResponseDto: {
      data: components['schemas']["OrgConnectionDto"];
    };
    OrgDnsRecordDto: {
      host: string;
      type: "TXT";
      value: string;
    };
    OrgMailboxDto: {
      _id: string;
      displayName: string;
      orgConnectionId: string;
      platform: "google" | "microsoft";
      profileId: string;
      username: string;
    };
    OrgMailboxResponseDto: {
      data: components['schemas']["OrgMailboxDto"];
    };
    OrgSetupDto: {
      adminConsentUrl?: string | null;
      adminConsoleUrl?: string;
      applicationPermissions?: string[];
      clientId?: string | null;
      directoryScope?: string | null;
      dnsRecord?: components['schemas']["OrgDnsRecordDto"];
      scopes?: string[];
      type: "google_domain_wide_delegation" | "microsoft_admin_consent";
    };
    OrgUserDto: {
      accountId: string | null;
      allowed: boolean;
      email: string;
      id: string;
      name: string | null;
    };
    OrgUserListDto: {
      data: components['schemas']["OrgUserDto"][];
      nextCursor: string | null;
    };
    OutbrainAdsCredentialsRequestDto: {
      name?: string;
      outbrainMarketerId: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    OutbrainAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      outbrainMarketerId: string;
      redirectUrl?: string;
    };
    PaddleCredentialsRequestDto: {
      apiKey: string;
      name?: string;
      profileId: string;
      redirect_url?: string;
    };
    PageUserAssignedDto: {
      businessId: string;
      pageId: string;
      user: components['schemas']["PageUserAssignmentDto"];
    };
    PageUserAssignmentDto: {
      id: string;
      tasks: string[];
    };
    PageUserDto: {
      id: string;
      name: string;
      tasks: string[];
    };
    PageUserRemovedDto: {
      pageId: string;
      removed: true;
      userId: string;
    };
    PageUsersDto: {
      businessId: string;
      pageId: string;
      users: components['schemas']["PageUserDto"][];
    };
    PaginationDto: {
      limit: number;
      page: number;
      pages: number;
      total: number;
    };
    PanelSessionDto: {
      createdAt: string;
      current: boolean;
      deviceLabel: string | null;
      expiresAt: string;
      id: string;
      lastSeenAt: string;
    };
    PanelSessionListDto: {
      data: components['schemas']["PanelSessionDto"][];
    };
    ParkAccountsRequestDto: {
      accountIds: string[];
      reason?: string;
    };
    ParkAccountsResponseDto: {
      parked: string[];
      skipped: components['schemas']["AccountParkSkippedDto"][];
    };
    PatchPostDto: {
      content?: string;
      crosspostingEnabled?: boolean;
      exactTiming?: boolean;
      facebookSettings?: Record<string, unknown>;
      hashtags?: string[];
      internalNotes?: string | null;
      isDraft?: boolean;
      mediaIds?: string[];
      mediaItems?: components['schemas']["PostMediaItemDto"][];
      mentions?: string[];
      metadata?: Record<string, unknown>;
      platforms?: components['schemas']["CreatePostPlatformDto"][];
      publishNow?: boolean;
      queueId?: string;
      queuedFromProfile?: string;
      recycling?: components['schemas']["RecyclingConfigDto"];
      requiresApproval?: boolean;
      scheduledFor?: string;
      skipDuplicateCheck?: boolean;
      tags?: string[];
      tiktokSettings?: Record<string, unknown>;
      timezone?: string;
      title?: string;
      visibility?: "public" | "private" | "unlisted";
    };
    PaymentMethodDto: {
      brand: string;
      createdAt: string;
      expMonth: number;
      expYear: number;
      id: string;
      isDefault: boolean;
      last4: string;
    };
    PaymentMethodListDto: {
      data: components['schemas']["PaymentMethodDto"][];
    };
    PendingOAuthDataResponseDto: {
      boards?: components['schemas']["PendingOAuthSelectionResourceDto"][];
      expiresIn: number;
      organizations?: components['schemas']["PendingOAuthSelectionResourceDto"][];
      platform: "linkedin" | "pinterest" | "snapchat";
      profileId: string;
      profiles?: components['schemas']["PendingOAuthSelectionResourceDto"][];
      selectionType: "organizations" | "boards" | "profiles";
    };
    PendingOAuthSelectionResourceDto: {
      id: string;
      name: string;
      urn?: string;
    };
    PendingWhatsAppDisplayNameDto: {
      name: string;
      status: "PENDING_REVIEW";
    };
    PinPostDto: {
      accountId?: string;
      platform: string;
    };
    PinPostResponseDto: {
      message: string;
      pinned: boolean;
      platformPostId: string;
      success: boolean;
    };
    PinterestAccountInsightsResponseDto: {
      accountId: string;
      dataDelay: string;
      dateRange: components['schemas']["PinterestInsightRangeDto"];
      metricType: "time_series" | "total_value";
      metrics: Record<string, {
        total: number;
        values?: {
          date: string;
          value: number;
        }[];
      }>;
      platform: "pinterest";
      success: true;
      unavailableMetrics?: components['schemas']["PinterestUnavailableMetricDto"][];
    };
    PinterestBoardCreateResultDto: {
      board: components['schemas']["PinterestCreatedBoardDto"];
    };
    PinterestBoardDto: {
      description?: string;
      id?: string;
      name?: string;
      privacy?: components['schemas']["PinterestBoardPrivacy"];
    };
    PinterestBoardListDto: {
      boards?: components['schemas']["PinterestBoardDto"][];
    };
    PinterestBoardPrivacy: "PUBLIC" | "PROTECTED" | "SECRET";
    PinterestBoardSectionDto: {
      boardId: string;
      id: string;
      name: string;
    };
    PinterestBoardSectionListDto: {
      data: components['schemas']["PinterestBoardSectionDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    PinterestBoardSelectionBoardDto: {
      description?: string;
      id: string;
      name: string;
      privacy?: "PUBLIC" | "PROTECTED" | "SECRET";
    };
    PinterestBoardSelectionCompleteAccountDto: {
      accountId?: string;
      defaultBoardName?: string;
      displayName?: string;
      isActive?: boolean;
      platform?: "pinterest";
      profilePicture?: string;
      username?: string;
    };
    PinterestBoardSelectionCompleteRequestDto: {
      boardId: string;
      boardName?: string;
      expiresIn?: number;
      profileId: string;
      redirect_url?: string;
      refreshToken?: string;
      tempToken: string;
      userProfile?: Record<string, unknown>;
    };
    PinterestBoardSelectionCompleteResponseDto: {
      account?: components['schemas']["PinterestBoardSelectionCompleteAccountDto"];
      message?: string;
      redirect_url?: string;
    };
    PinterestBoardSelectionResponseDto: {
      boards: components['schemas']["PinterestBoardSelectionBoardDto"][];
    };
    PinterestCreateBoardDto: {
      description?: string;
      name: string;
      privacy?: components['schemas']["PinterestCreateBoardPrivacy"];
    };
    PinterestCreateBoardPrivacy: "PUBLIC" | "PROTECTED";
    PinterestCreateLikeValidatePostPlatformDto: {
      accountId?: string;
      options: components['schemas']["PinterestPostOptionsDto"];
      platform: "pinterest";
    };
    PinterestCreatePostPlatformDto: {
      accountId: string;
      customContent?: string;
      customMedia?: components['schemas']["PostMediaItemDto"][];
      options?: components['schemas']["PinterestPostOptionsDto"];
      platform: "pinterest";
      platformSpecificData?: components['schemas']["PinterestPostOptionsDto"];
      scheduledFor?: string;
    };
    PinterestCreatedBoardDto: {
      description?: string;
      id: string;
      name: string;
      privacy: components['schemas']["PinterestCreateBoardPrivacy"];
      url?: string;
    };
    PinterestDefaultBoardResultDto: {
      account: components['schemas']["PinterestUpdatedAccountDto"];
      message: "Default Pinterest board updated successfully";
    };
    PinterestInsightRangeDto: {
      since: string;
      until: string;
    };
    PinterestPostOptionsDto: {
      altText?: string;
      boardId: string;
      boardSectionId?: string;
      coverImageKeyFrameTime?: number;
      coverImageUrl?: string;
      isAiGenerated?: boolean;
      link?: string;
      title?: string;
      url?: string;
    };
    PinterestUnavailableMetricDto: {
      message: string;
      metric: string;
      reason: "no_data";
    };
    PinterestUpdatedAccountDto: {
      _id: string;
      displayName?: string;
      enabled?: boolean;
      followersCount?: number;
      followersLastUpdated?: string;
      isActive: true;
      metadata?: Record<string, unknown>;
      needsReconnection?: boolean;
      parentAccountId?: string | null;
      platform: "pinterest";
      profileId: string | {
        _id?: string;
        color?: string;
        createdAt?: string;
        description?: string;
        isDefault?: boolean;
        isOverLimit?: boolean;
        name?: string;
        userId?: string;
      };
      profilePicture?: string | null;
      profileUrl?: string;
      username?: string;
    };
    PinterestValidatePostDto: {
      content: string;
      options: components['schemas']["PinterestPostOptionsDto"];
      platform: "pinterest";
    };
    PipedriveCredentialsRequestDto: {
      apiToken: string;
      domain: string;
      profileId: string;
    };
    PlatformAnalyticsDto: {
      accountId: string;
      analytics: components['schemas']["AnalyticsMetricsDto"];
      errorMessage?: string | null;
      platform: "pinterest" | "twitter" | "facebook" | "instagram" | "threads";
      platformPostId: string;
      platformPostUrl?: string | null;
      status?: "published" | "failed";
      syncStatus?: "synced" | "pending" | "unavailable";
    };
    PlatformCapabilitiesDto: {
      ads: false | components['schemas']["AdsCapabilityDto"];
      analytics: false | components['schemas']["AnalyticsCapabilityDto"];
      inbox: false | components['schemas']["InboxCapabilityDto"];
      publish: false | components['schemas']["PublishCapabilityDto"];
    };
    PlatformCapabilityDto: {
      accountCapability?: components['schemas']["AccountCapabilityDto"];
      apiSunsetAt: string | null;
      apiVersion: string;
      capabilities: components['schemas']["PlatformCapabilitiesDto"];
      mediaDelivery: "url" | "binary" | "resumable";
      oauthConnectConfigured?: boolean;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      quotaModel: {
        costPerPost: number;
        dailyUnits: number;
        type: "shared";
      } | {
        type: "per-tenant";
      } | {
        type: "metered";
        unitCost: number;
      } | {
        type: "unlimited";
      };
    };
    PlatformInviteDto: {
      _id: string;
      accountId: string | null;
      expiresAt: string;
      inviteUrl: string;
      loginMethod: "instagram_login" | "facebook_login" | null;
      platform: "facebook" | "instagram" | "linkedin" | "twitter" | "threads" | "tiktok" | "youtube" | "pinterest" | "reddit" | "bluesky" | "snapchat" | "googlebusiness" | null;
    };
    PlatformInviteResponseDto: {
      handoff?: components['schemas']["ConnectHandoffLinkDto"];
      invite: components['schemas']["PlatformInviteDto"];
    };
    PlatformQueryFilterDto: {
      field: string;
      operator: string;
      value: string | number | boolean | Array<string | number>;
    };
    PlatformQueryPaginationDto: {
      hasMore: boolean;
      nextCursor: string | null;
    };
    PlatformQueryResponseDto: {
      data: Record<string, unknown>[];
      meta?: {
        platform: string;
        source: string;
        [key: string]: unknown;
      };
      pagination: components['schemas']["PlatformQueryPaginationDto"];
    };
    PlatformQuotaUsageDto: {
      accountId: string;
      deferredCount: number;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      platformAccountId: string;
      profileId: string;
      quotaModel: {
        costPerPost: number;
        dailyUnits: number;
        type: "shared";
      } | {
        type: "per-tenant";
      } | {
        type: "metered";
        unitCost: number;
      } | {
        type: "unlimited";
      } | null;
      unitsRemaining: number | null;
      unitsRemainingReason: "shared_pool_not_tenant_scoped" | "per_tenant_limit_undeclared" | "metered_usage_uncapped" | "unlimited_quota_model" | "quota_model_unavailable" | null;
      unitsUsed: number;
      window: components['schemas']["UsageWindowDto"];
    };
    PlatformStatusDto: {
      openOriginCircuits: number;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      scope: "platform" | "origin";
      since: string | null;
      status: "operational" | "degraded" | "outage" | "unknown";
    };
    PollCliDeviceAuthResultDto: {
      apiKey?: string | null;
      expiresAt?: string;
      status: "pending" | "authorized" | "denied";
    };
    PollRssFeedResponseDto: {
      feed: components['schemas']["RssFeedDto"];
      queuedForPoll: true;
    };
    PostAnalyticsDto: {
      analytics: components['schemas']["AnalyticsMetricsDto"];
      content?: string;
      isAiGenerated?: boolean;
      isExternal?: boolean;
      isSharedToFeed?: boolean;
      mediaAudioType?: "MUSIC" | "ORIGINAL_SOUND";
      mediaProductType?: "FEED" | "REELS" | "STORY" | "AD";
      message?: string | null;
      platform?: "pinterest" | "twitter" | "facebook" | "instagram" | "threads";
      platformAnalytics: components['schemas']["PlatformAnalyticsDto"][];
      platformPostUrl?: string | null;
      postId: string;
      publishedAt?: string | null;
      scheduledFor?: string;
      status?: "published" | "failed" | "partial";
      syncStatus?: "synced" | "pending" | "partial" | "unavailable";
      videoDurationSeconds?: number | null;
    };
    PostApprovalActionResponseDto: {
      approvalNote: string | null;
      approvalReviewedAt: string | null;
      approvalReviewedBy: string | null;
      approvalStatus: "pending_approval" | "approved" | "rejected" | null;
      approvalSubmittedBy: string | null;
      id: string;
      status: "draft" | "pending_approval" | "scheduled" | "queued" | "publishing" | "published" | "partial" | "failed" | "cancelled";
    };
    PostAuthenticityListDto: {
      count: number;
      posts: components['schemas']["PostAuthenticityReportDto"][];
    };
    PostAuthenticityMetricsDto: {
      comments: number;
      impressions: number;
      likes: number;
      shares: number;
    };
    PostAuthenticityReportDto: {
      analyzedAt: string;
      cached: boolean;
      computedAt: string;
      confidence: number;
      metrics: components['schemas']["PostAuthenticityMetricsDto"];
      postId: string;
      profileId: string;
      reasons: components['schemas']["AuthenticityReasonDto"][];
      sampleCount: number;
      score: number;
      signals: string[];
      verdict: "authentic" | "mixed" | "suspicious" | "anomalous" | "insufficient_data";
      version: string;
    };
    PostCommentsEnabledResponseDto: {
      accountId: string;
      commentsEnabled: boolean;
      message: string;
      platformPostId: string;
      success: boolean;
    };
    PostDeleteResponseDto: {
      message?: string;
    };
    PostDetailDto: {
      _id: string;
      approvalNote: string | null;
      approvalReviewedAt: string | null;
      approvalStatus: "pending_approval" | "approved" | "rejected" | null;
      content: string | null;
      contentNotRetained?: boolean;
      createdAt: string;
      exactTiming: boolean;
      hashtags?: string[];
      id: string;
      internalNotes: string | null;
      mediaItems?: components['schemas']["PostResponseMediaItemDto"][];
      mentions?: string[];
      metadata?: Record<string, unknown>;
      platforms?: components['schemas']["PostResponsePlatformDto"][];
      profileId: string;
      queueId: string | null;
      queueSlot: components['schemas']["PostQueueSlotDto"] | null;
      queuedFromProfile?: string;
      recycledFromPostId?: string;
      recycling?: components['schemas']["RecyclingStateDto"];
      scheduleAdjusted: boolean;
      scheduleKind: "absolute" | "recurring" | null;
      scheduledFor: string | null;
      status: "draft" | "pending_approval" | "scheduled" | "queued" | "publishing" | "published" | "partial" | "failed" | "cancelled";
      tags?: string[];
      timezone: string;
      title?: string;
      updatedAt: string;
      visibility?: "public" | "private" | "unlisted";
    };
    PostDetailResponseDto: {
      mediaIds: string[];
      mediaItems: components['schemas']["PostMediaItemDto"][];
      message?: string;
      post: components['schemas']["PostDetailDto"];
      targets: components['schemas']["CreatedPostTargetDto"][];
      warnings?: string[];
    };
    PostDetailTargetDto: {
      accountId: string;
      editCount: number;
      editHistory: components['schemas']["TwitterPostEditHistoryDto"][];
      editedContent: string | null;
      heldDecision: components['schemas']["HeldTargetDecisionDto"] | null;
      id: string;
      lastEditedAt: string | null;
      platform: string;
      platformPostId: string | null;
      platformPostUrl: string | null;
      scheduledFor: string | null;
      status: "scheduled" | "queued" | "publishing" | "published" | "failed" | "held" | "cancelled";
    };
    PostListDto: {
      data: Array<components['schemas']["PostDetailDto"] | components['schemas']["ExternalPostListItemDto"]>;
      hasMore: boolean;
      nextCursor: string | null;
      pagination: components['schemas']["PostListPaginationDto"];
      posts: Array<components['schemas']["PostDetailDto"] | components['schemas']["ExternalPostListItemDto"]>;
    };
    PostListPaginationDto: {
      limit: number;
      page?: number;
      pages?: number;
      total?: number;
    };
    PostLogDto: {
      accountId: string;
      attempts: number;
      createdAt: string;
      errorCode: string | null;
      errorMessage: string | null;
      id: string;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon";
      platformPostId: string | null;
      platformPostUrl: string | null;
      postId: string;
      publishedAt: string | null;
      queuedAt: string | null;
      scheduledFor: string | null;
      status: "scheduled" | "queued" | "publishing" | "published" | "failed" | "held" | "cancelled";
      targetId: string;
    };
    PostLogListDto: {
      data: components['schemas']["PostLogDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    PostMediaItemDto: {
      altText?: string;
      mediaId: string;
    };
    PostMetricChangeDto: {
      accountId: string;
      deleted: boolean;
      metrics: Record<string, number | null>;
      platform: string;
      platformPostId: string;
      profileId: string;
      publishedAt: string;
      syncedAt: string;
    };
    PostMetricRowDto: {
      accountId: string;
      date?: string;
      externalPostId: string | null;
      lastSyncedAt: string | null;
      metrics: Record<string, number | null>;
      platform: string;
      platformPostId: string | null;
      platformPostUrl: string | null;
      postId: string | null;
      profileId: string | null;
      publishedAt: string | null;
      syncError: components['schemas']["PostSyncErrorDto"] | null;
      syncStatus: "synced" | "pending" | "unavailable";
    };
    PostMetricsMetaDto: {
      entity: "posts";
      fromDate: string | null;
      granularity: "total" | "day";
      missingIds: string[];
      stale: boolean;
      staleSince: string | null;
      toDate: string | null;
    };
    PostMetricsResponseDto: {
      data: Array<components['schemas']["PostMetricRowDto"] | components['schemas']["PostMetricChangeDto"]>;
      meta: components['schemas']["PostMetricsMetaDto"];
      pagination: components['schemas']["PlatformQueryPaginationDto"];
    };
    PostPlatformErrorDto: {
      code?: number;
      message: string;
      subcode?: number;
    };
    PostPollOptionDto: {
      index: number;
      percentage: number;
      text: string;
      votes: number;
    };
    PostPollResponseDto: {
      accountId: string;
      options: components['schemas']["PostPollOptionDto"][];
      platform: "instagram";
      platformPostId: string;
      postId: string;
      question: string | null;
      targetId: string;
      totalVotes: number;
    };
    PostQueueSlotDto: {
      dayOfWeek: number;
      id: string;
      time: string;
    };
    PostRecyclingDto: {
      contentVariations: string[];
      enabled: boolean;
      expireCount: number | null;
      expireDate: string | null;
      gap: number | null;
      gapFreq: "week" | "month" | null;
      lastAt: string | null;
      nextAt: string | null;
      postId: string;
      recyclingCount: number;
      startDate: string | null;
    };
    PostResponseMediaItemDto: {
      altText?: string;
      mediaId: string;
      mimeType?: string;
      size?: number;
      type?: "image" | "video" | "gif" | "document";
    };
    PostResponsePlatformDto: {
      accountId: string;
      customContent?: string;
      customMedia?: components['schemas']["PostMediaItemDto"][];
      deletedAt?: string;
      errorCategory?: "auth_expired" | "user_content" | "user_abuse" | "account_issue" | "platform_rejected" | "platform_error" | "platform_rate_limit" | "quota_exhausted" | "system_error" | "unknown";
      errorMessage?: string;
      errorSource?: "user" | "platform" | "system";
      isTrialReel?: true;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon";
      platformError?: components['schemas']["PostPlatformErrorDto"];
      platformPostId?: string;
      platformPostUrl?: string;
      platformSpecificData?: Record<string, unknown>;
      publishedAt?: string;
      scheduledFor?: string;
      status: "scheduled" | "queued" | "publishing" | "published" | "failed" | "held" | "cancelled";
      trialGraduationStrategy?: "MANUAL" | "SS_PERFORMANCE";
    };
    PostSampleDto: {
      comments: number;
      completionRate: number | null;
      likes: number;
      saves: number | null;
      shares: number | null;
      syncedAt: string;
      views: number;
      watchSeconds: number | null;
    };
    PostSamplesResponseDto: {
      postId: string;
      samples: components['schemas']["PostSampleDto"][];
    };
    PostSyncErrorDto: {
      code: string | null;
      message: string;
    };
    PostTemplateDto: {
      accountIds: string[];
      assetIds: string[];
      content: string;
      createdAt: string;
      id: string;
      name: string;
      platformOptions: Record<string, unknown>;
      profileId: string;
      queueId: string | null;
      tags: string[];
      updatedAt: string;
    };
    PostTemplateResponseDto: {
      template: components['schemas']["PostTemplateDto"];
    };
    PostTimelineDayDto: {
      clicks?: number;
      comments?: number;
      date: string;
      impressions?: number;
      likes?: number;
      platform: string;
      platformPostId: string;
      reach?: number;
      saves?: number;
      shares?: number;
      views?: number;
    };
    PostTimelineResponseDto: {
      postId: string;
      timeline: components['schemas']["PostTimelineDayDto"][];
    };
    PostingFrequencyResponseDto: {
      frequency: components['schemas']["PostingFrequencyRowDto"][];
    };
    PostingFrequencyRowDto: {
      avg_engagement: number;
      avg_engagement_rate: number;
      platform: string;
      posts_per_week: number;
      weeks_count: number;
    };
    PrepareMediaDto: {
      target: "instagram" | "instagram_story" | "facebook" | "facebook_reel" | "facebook_story" | "threads" | "tiktok" | "linkedin" | "twitter" | "bluesky" | "pinterest" | "reddit" | "snapchat" | "telegram" | "googlebusiness" | "youtube_thumbnail";
      url: string;
    };
    PrepareMediaResponseDto: {
      changed: boolean;
      mediaType: "image" | "video";
      originalSize: number;
      outputSize: number;
      target: string;
      url: string;
    };
    PresignMediaDto: {
      checksum?: string;
      mime: "image/jpeg" | "image/png" | "image/webp" | "image/gif" | "video/mp4" | "video/quicktime" | "video/webm" | "application/pdf" | "application/zip" | "application/octet-stream";
      sizeBytes: number;
    };
    PresignMediaResponseDto: {
      media: components['schemas']["MediaDto"];
      upload: components['schemas']["MediaUploadDto"];
    };
    PreviewBalanceTopUpDto: {
      amountMicros?: number;
      amountUsd?: number;
    };
    ProfileCallLimitDto: {
      limit: number | null;
      remaining: number | null;
      used: number;
      window: "concurrent" | "rolling_hour" | "rolling_24h";
    };
    ProfileCallLimitsResponseDto: {
      profile: components['schemas']["ProfileOwnCallLimitsDto"];
      profileId: string;
      team: components['schemas']["TeamCallLimitsDto"];
    };
    ProfileDeleteResponseDto: {
      message?: string;
    };
    ProfileDto: {
      color?: string;
      contentRetention?: "standard" | "none";
      createdAt?: string;
      description?: string;
      effectiveContentRetention?: "standard" | "none";
      id: string;
      isDefault?: boolean;
      name: string;
      timezone: string;
      userId?: string;
    };
    ProfileGetResponseDto: {
      id: string;
      name: string;
      profile: components['schemas']["ZernioProfileProjectionDto"];
      timezone: string;
    };
    ProfileListDto: {
      data: components['schemas']["ProfileDto"][];
      hasMore: boolean;
      limit?: number;
      nextCursor: string | null;
      profiles?: components['schemas']["ZernioProfileProjectionDto"][];
      skip?: number;
      total?: number;
    };
    ProfileMutationResponseDto: {
      color?: string;
      contentRetention?: "standard" | "none";
      createdAt?: string;
      description?: string;
      effectiveContentRetention?: "standard" | "none";
      id: string;
      isDefault?: boolean;
      message: string;
      name: string;
      profile: components['schemas']["ZernioProfileProjectionDto"];
      timezone: string;
      userId?: string;
    };
    ProfileOwnCallLimitsDto: {
      dailyCallSpendUsd?: components['schemas']["ProfileCallLimitDto"];
      forwardedMinutesPerDay?: components['schemas']["ProfileCallLimitDto"];
      outboundCallsPerHour?: components['schemas']["ProfileCallLimitDto"];
    };
    ProfilePauseResponseDto: {
      paused: boolean;
      pausedAt: string;
      pausedPostsCount: number;
      pausedQueuesCount: number;
      profileId: string;
    };
    ProfileResumeResponseDto: {
      profileId: string;
      resumed: boolean;
      resumedAt: string;
      resumedPostsCount: number;
      resumedQueuesCount: number;
    };
    PublicUpstreamErrorDto: {
      code: "upstream_authentication_failed" | "upstream_authorization_failed" | "upstream_error" | "upstream_rate_limited" | "upstream_rejected" | "upstream_timeout" | "upstream_unavailable";
      message: "Provider authentication failed." | "Provider authorization failed." | "Provider request failed." | "Provider rate limit reached." | "Provider rejected the request." | "Provider request timed out." | "Provider is temporarily unavailable.";
    };
    PublishCapabilityDto: {
      carousel: false | components['schemas']["CapabilityCarouselDto"];
      contentRequirements?: components['schemas']["PublishContentRequirementsDto"];
      document?: false | components['schemas']["CapabilityDocumentDto"];
      image: false | components['schemas']["CapabilityImageDto"];
      nativeScheduling: boolean;
      requiredOptions: string[];
      text: components['schemas']["CapabilityTextDto"];
      video: false | components['schemas']["CapabilityVideoDto"];
    };
    PublishContentAlternativeDto: {
      media: boolean;
      options: string[];
      text: boolean;
    };
    PublishContentRequirementsDto: {
      alternatives: components['schemas']["PublishContentAlternativeDto"][];
    };
    PurchaseWhatsAppAlreadyPurchasedResponseDto: {
      numberId: string;
      phoneNumber: string;
      status: "already_purchased";
    };
    PurchaseWhatsAppCheckoutResponseDto: {
      checkoutUrl: string;
      message: string;
    };
    PurchaseWhatsAppKycRequiredResponseDto: {
      country: string;
      kycUrl: string;
      numberType: "local" | "mobile" | "national" | "toll_free";
      status: "kyc_required";
    };
    PurchaseWhatsAppPhoneNumberDto: {
      allowMultiple?: boolean;
      country?: string;
      profileId: string;
      purchaseIntentId?: string;
    };
    PurchaseWhatsAppProvisionedNumberDto: {
      country: string;
      id: string;
      metaPreverifiedId?: string;
      metaVerificationStatus?: string;
      phoneNumber: string;
      provisionedAt?: string;
      status: "pending_payment" | "pending_regulatory" | "regulatory_declined" | "provisioning" | "verifying" | "active" | "suspended" | "releasing" | "released";
    };
    PurchaseWhatsAppProvisionedResponseDto: {
      message: string;
      phoneNumber: components['schemas']["PurchaseWhatsAppProvisionedNumberDto"];
    };
    PurgeInboxRequestDto: {
      accountId?: string;
      profileId?: string;
    };
    PurgeInboxResponseDto: {
      deletedConversations: number;
      deletedMessages: number;
      deletedSyncCursors: number;
    };
    PutAiProviderCredentialDto: {
      apiKey: string;
      baseUrl?: string | null;
    };
    PutSsoConnectionDto: {
      clientId: string;
      clientSecret: string;
      emailDomain: string;
      enabled: boolean;
      issuer: string;
    };
    QueryAdInsightsResponseDto: {
      data: Record<string, unknown>[];
      objectId: string;
      paging: components['schemas']["AdInsightsPagingDto"];
    };
    QueryGoogleAdsRequestDto: {
      accountId: string;
      adAccountId?: string;
      cursor?: string;
      query: string;
    };
    QueryGoogleAnalyticsRealtimeRequestDto: {
      accountId: string;
      dimensionFilter?: Record<string, unknown>;
      dimensions?: string[];
      limit?: number;
      metricFilter?: Record<string, unknown>;
      metrics: string[];
      minuteRanges?: components['schemas']["GoogleAnalyticsMinuteRangeDto"][];
      orderBys?: Record<string, unknown>[];
      reportType: "realtime";
    };
    QueryGoogleAnalyticsStandardRequestDto: {
      accountId: string;
      currencyCode?: string;
      cursor?: string;
      dateRanges?: components['schemas']["GoogleAnalyticsDateRangeDto"][];
      dimensionFilter?: Record<string, unknown>;
      dimensions?: string[];
      keepEmptyRows?: boolean;
      limit?: number;
      metricAggregations?: Array<"TOTAL" | "MAXIMUM" | "MINIMUM">;
      metricFilter?: Record<string, unknown>;
      metrics: string[];
      orderBys?: Record<string, unknown>[];
      reportType: "standard";
    };
    QueryMetaAdsRequestDto: {
      accountId: string;
      actionAttributionWindows?: string[];
      actionBreakdowns?: string[];
      actionReportTime?: string;
      adAccountId: string;
      breakdowns?: string[];
      cursor?: string;
      datePreset?: string;
      fields?: string[];
      filtering?: components['schemas']["PlatformQueryFilterDto"][];
      fromDate?: string;
      level?: "ad" | "adset" | "campaign" | "account";
      limit?: number;
      timeIncrement?: "monthly" | "all_days" | number;
      toDate?: string;
      useUnifiedAttributionSetting?: boolean;
    };
    QueryTikTokAdsRequestDto: {
      accountId: string;
      adAccountId: string;
      cursor?: string;
      dataLevel: "AUCTION_ADVERTISER" | "AUCTION_CAMPAIGN" | "AUCTION_ADGROUP" | "AUCTION_AD";
      dimensions: string[];
      filtering?: components['schemas']["PlatformQueryFilterDto"][];
      fromDate: string;
      metrics: string[];
      pageSize?: number;
      reportType?: "BASIC" | "AUDIENCE";
      toDate: string;
    };
    QueueDto: {
      createdAt: string;
      id: string;
      name: string;
      profileId: string;
      slots: components['schemas']["QueueSlotDto"][];
      timezone: string;
      updatedAt: string;
    };
    QueueListDto: {
      data: components['schemas']["QueueDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    QueueScheduleCompatibilityDto: {
      _id?: string;
      active?: boolean;
      createdAt?: string;
      isDefault?: boolean;
      name?: string;
      profileId?: string;
      slots?: components['schemas']["QueueScheduleSlotDto"][];
      timezone?: string;
      updatedAt?: string;
    };
    QueueScheduleDeleteResponseDto: {
      deleted?: boolean;
      deletedCount?: number;
      message?: string;
      success?: boolean;
    };
    QueueScheduleMutationResponseDto: {
      isNewQueue?: boolean;
      nextSlots?: string[];
      reshuffledCount?: number;
      schedule?: components['schemas']["QueueScheduleCompatibilityDto"];
      skippedDailyLimit?: number;
      success?: boolean;
    };
    QueueScheduleNextSlotResponseDto: {
      nextSlot?: string;
      profileId?: string;
      queueId?: string;
      queueName?: string;
      timezone?: string;
    };
    QueueSchedulePreviewResponseDto: {
      count?: number;
      profileId?: string;
      queueId?: string;
      queueName?: string;
      slots?: string[];
    };
    QueueScheduleSlotDto: {
      dayOfWeek?: number;
      time?: string;
    };
    QueueSchedulesResponseDto: {
      count?: number;
      queues?: components['schemas']["QueueScheduleCompatibilityDto"][];
    };
    QueueSlotDto: {
      dayOfWeek: number;
      id: string;
      time: string;
    };
    QueueSlotsResponseDto: {
      exists?: boolean;
      nextSlots?: string[];
      schedule?: components['schemas']["QueueScheduleCompatibilityDto"];
    };
    QuoraAdsCredentialsRequestDto: {
      accessToken: string;
      name?: string;
      profileId: string;
      quoraAccountId: string;
      redirect_url?: string;
      state?: string;
    };
    QuoraAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      quoraAccountId: string;
      redirectUrl?: string;
    };
    RankedAdCreativeDto: {
      body: string | null;
      headline: string | null;
      linkUrl: string | null;
      thumbnailUrl: string | null;
      type: string | null;
    };
    RankedAdDto: {
      adId: string;
      adSetName: string | null;
      campaignName: string | null;
      creative: components['schemas']["RankedAdCreativeDto"];
      currency: string | null;
      metrics: components['schemas']["RankedAdMetricsDto"];
      name: string;
      platform: string;
      platformAdId: string | null;
      rank: number;
      status: string | null;
    };
    RankedAdListDto: {
      ads: components['schemas']["RankedAdDto"][];
    };
    RankedAdMetricsDto: {
      clicks: number;
      conversions: number;
      costPerConversion: number;
      ctr: number;
      frequency: number;
      holdRate?: number | null;
      hookRate?: number | null;
      impressions: number;
      purchaseValue: number;
      reach: number;
      roas: number;
      spend: number;
      videoViews2s?: number | null;
      videoViews6s?: number | null;
    };
    RebindMetaAdsBindingDto: {
      accountId: string;
    };
    RecoveryCodesDto: {
      recoveryCodes: string[];
    };
    RecyclePostDto: {
      exactTiming?: boolean;
      platforms?: components['schemas']["CreatePostPlatformDto"][];
      publishNow?: boolean;
      queueId?: string;
      queuedFromProfile?: string;
      scheduledFor?: string;
      skipDuplicateCheck?: boolean;
      timezone?: string;
    };
    RecyclePostResponseDto: {
      existingPost: boolean;
      message: string;
      post: components['schemas']["CreatedPostDto"];
      sourcePostId: string;
      targets: components['schemas']["CreatedPostTargetDto"][];
    };
    RecyclingConfigDto: {
      contentVariations?: string[];
      enabled?: boolean;
      expireCount?: number | null;
      expireDate?: string | null;
      gap?: number;
      gapFreq?: "week" | "month";
      startDate?: string;
    };
    RecyclingStateDto: {
      contentVariationIndex: number;
      contentVariations: string[];
      enabled: boolean;
      expireCount?: number;
      expireDate?: string;
      gap?: number;
      gapFreq?: "week" | "month";
      lastRecycledAt?: string;
      nextRecycleAt?: string;
      recycleCount: number;
      startDate?: string;
    };
    RedditDefaultSubredditResultDto: {
      defaultSubreddit: string;
      success: true;
    };
    RedditEngagementSuccessDto: {
      success: true;
    };
    RedditFlairDto: {
      backgroundColor: string;
      id: string;
      text: string;
      textColor: "dark" | "light";
      textEditable: boolean;
    };
    RedditFlairListDto: {
      flairs: components['schemas']["RedditFlairDto"][];
    };
    RedditPostFlairInputDto: {
      flairTemplateId: string;
      postId: string;
      subreddit: string;
      text?: string;
    };
    RedditReadItemDto: {
      author: string;
      createdUtc: number;
      flairText: string | null;
      fullname: string;
      galleryImages?: string[];
      id: string;
      isGallery: boolean;
      numComments: number;
      over18: boolean;
      permalink: string;
      score: number;
      selftext: string;
      stickied: boolean;
      subreddit: string;
      title: string;
      url: string;
    };
    RedditReadPageDto: {
      after: string | null;
      before: string | null;
      items: components['schemas']["RedditReadItemDto"][];
    };
    RedditSubredditDto: {
      id: string;
      name: string;
      over18: boolean;
      title: string;
      url: string;
    };
    RedditSubredditListDto: {
      defaultSubreddit?: string;
      hasMore?: boolean;
      nextCursor?: string | null;
      subreddits: components['schemas']["RedditSubredditDto"][];
    };
    RedditSubredditRuleDto: {
      createdUtc: number;
      description: string;
      kind: "all" | "link" | "comment";
      priority: number;
      shortName: string;
      violationReason: string;
    };
    RedditSubredditRulesResponseDto: {
      rules: components['schemas']["RedditSubredditRuleDto"][];
      siteRules: string[];
    };
    RedditThreadCommentDto: {
      author: string;
      body: string;
      createdUtc: number;
      depth: number;
      distinguished: string | null;
      edited: boolean;
      fullname: string;
      id: string;
      isSubmitter: boolean;
      numReplies: number;
      parentId: string;
      permalink: string;
      score: number;
      stickied: boolean;
    };
    RedditThreadDto: {
      items: components['schemas']["RedditThreadCommentDto"][];
      more: string[];
      post: components['schemas']["RedditReadItemDto"] | null;
    };
    RedditVoteInputDto: {
      direction: 1 | 0 | -1;
      thingId: string;
    };
    RedeliverWebhookEventDto: {
      eventId: string;
      webhookId: string;
    };
    RedeliverWebhookEventResponseDto: {
      deliveryId: string;
      message: string;
      success: boolean;
    };
    RegenerateRecoveryCodesDto: {
      code?: string;
      password: string;
      recoveryCode?: string;
    };
    RegisterDto: {
      acceptTerms: true;
      email: string;
      name?: string | null;
      password: string;
      teamName?: string;
      termsVersion: "2026-12-17.2";
      timezone?: string;
    };
    RegisterImessageSenderDto: {
      apiKey?: string;
      displayName?: string;
      profileId: string;
      provider?: "loopmessage";
      sender: string;
    };
    RegisterImessageSenderResponseDto: {
      account: components['schemas']["ImessageSenderDto"];
      success: boolean;
      webhook: components['schemas']["ImessageWebhookDto"];
    };
    RegisterOAuthClientDto: {
      client_name?: string;
      grant_types?: Array<"authorization_code" | "refresh_token">;
      redirect_uris: string[];
      response_types?: "code"[];
      token_endpoint_auth_method?: "none";
    };
    RegisterPendingDto: {
      verification: "pending";
    };
    RegisterWhatsAppNumberRequestDto: {
      pin?: string;
    };
    RegisterWhatsAppNumberResponseDto: {
      accountId: string;
      phoneNumberId: string;
      registered: true;
    };
    RejectPostDto: {
      note: string;
    };
    ReleaseConversationAutomationHoldDto: {
      accountId: string;
    };
    ReleaseWhatsAppPhoneNumberResponseDto: {
      message: string;
      phoneNumber?: {
        id: string;
        phoneNumber: string;
        releasedAt: string;
        status: "released";
      };
    };
    ReleasedConversationAutomationHoldResponseDto: {
      hold: components['schemas']["ConversationAutomationHoldDto"];
    };
    RemediateWhatsAppNumberDto: {
      address?: components['schemas']["WhatsAppKycAddressDto"];
      documents?: Array<components['schemas']["WhatsAppKycInlineDocumentDto"] | components['schemas']["WhatsAppKycUploadedDocumentDto"]>;
      values?: Record<string, string>;
    };
    RemediateWhatsAppNumberResponseDto: {
      phoneNumber?: {
        id: string;
        status: string;
      };
      status: "resubmitted";
    };
    RemoveTrackingTagUserResponseDto: {
      platform: string;
      removed: boolean;
      userId: string;
    };
    ReplaceAdAudienceCompaniesDto: {
      companies: components['schemas']["AdAudienceCompanyDto"][];
    };
    ReplaceAdAudienceCompaniesResponseDto: {
      message: string;
      numReceived: number;
    };
    ReplaceScimUserDto: {
      active?: boolean;
      displayName?: string;
      emails?: components['schemas']["ScimEmailDto"][];
      externalId?: string;
      name?: components['schemas']["ScimNameDto"];
      schemas?: string[];
      userName: string;
    };
    ReplyEmailRequestDto: {
      accountId: string;
      appendSignature?: boolean;
      attachments?: components['schemas']["EmailAttachmentInputDto"][];
      bcc?: components['schemas']["EmailAddressDto"][];
      cc?: components['schemas']["EmailAddressDto"][];
      from?: string;
      fromName?: string;
      headers?: Record<string, string>;
      holdAsDraft?: boolean;
      html?: string;
      metadata?: Record<string, string>;
      mode?: "reply" | "replyAll";
      replyTo?: components['schemas']["EmailAddressDto"][];
      scheduledFor?: string;
      signatureId?: string;
      subject?: string;
      text?: string;
      to?: components['schemas']["EmailAddressDto"][];
      trackLinks?: boolean;
      trackOpens?: boolean;
      trackReplies?: boolean;
    };
    RequestLogDto: {
      accountId: string | null;
      apiKeyId: string | null;
      attempts: number;
      createdAt: string;
      durationMs: number | null;
      errorCode: string | null;
      id: string;
      method: string;
      path: string;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | null;
      requestId: string;
      status: number | null;
      type: "publishing" | "api_request";
      upstreamError: components['schemas']["PublicUpstreamErrorDto"] | null;
      upstreamStatus: number | null;
    };
    RequestLogListDto: {
      data: components['schemas']["RequestLogDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    RequestTeamDeactivationResponseDto: {
      delivery: "sent" | "not_configured";
      expiresAt: string;
    };
    RequestWhatsAppCodeDto: {
      language?: string;
      method?: "SMS" | "VOICE";
    };
    RequestWhatsAppCodeResponseDto: {
      accountId: string;
      alreadyActive: boolean;
      method: string;
      phoneNumberId: string;
      requested: boolean;
    };
    ReserveRfPredictionDto: {
      accountId: string;
      adAccountId: string;
    };
    ReserveRfPredictionResponseDto: {
      adAccountId: string;
      prediction: components['schemas']["RfPredictionDto"];
    };
    ResetPasswordDto: {
      newPassword: string;
      token: string;
    };
    ResetPasswordResultDto: {
      reset: boolean;
    };
    ResolveMediaUploadLinkDto: {
      token: string;
    };
    RespondInstagramCollaborationInviteDto: {
      action: "accept" | "decline";
    };
    ResponseTimeBucketDto: {
      label: string;
      lowerSeconds: number;
      upperSeconds: number | null;
    };
    RestageAdChangeRequestDto: {
      acknowledge?: boolean;
    };
    RestateEventDto: {
      currency?: "AED" | "AFN" | "ALL" | "AMD" | "AOA" | "ARS" | "AUD" | "AWG" | "AZN" | "BAM" | "BBD" | "BDT" | "BHD" | "BIF" | "BMD" | "BND" | "BOB" | "BOV" | "BRL" | "BSD" | "BTN" | "BWP" | "BYN" | "BZD" | "CAD" | "CDF" | "CHE" | "CHF" | "CHW" | "CLF" | "CLP" | "CNY" | "COP" | "COU" | "CRC" | "CUP" | "CVE" | "CZK" | "DJF" | "DKK" | "DOP" | "DZD" | "EGP" | "ERN" | "ETB" | "EUR" | "FJD" | "FKP" | "GBP" | "GEL" | "GHS" | "GIP" | "GMD" | "GNF" | "GTQ" | "GYD" | "HKD" | "HNL" | "HTG" | "HUF" | "IDR" | "ILS" | "INR" | "IQD" | "IRR" | "ISK" | "JMD" | "JOD" | "JPY" | "KES" | "KGS" | "KHR" | "KMF" | "KPW" | "KRW" | "KWD" | "KYD" | "KZT" | "LAK" | "LBP" | "LKR" | "LRD" | "LSL" | "LYD" | "MAD" | "MDL" | "MGA" | "MKD" | "MMK" | "MNT" | "MOP" | "MRU" | "MUR" | "MVR" | "MWK" | "MXN" | "MXV" | "MYR" | "MZN" | "NAD" | "NGN" | "NIO" | "NOK" | "NPR" | "NZD" | "OMR" | "PAB" | "PEN" | "PGK" | "PHP" | "PKR" | "PLN" | "PYG" | "QAR" | "RON" | "RSD" | "RUB" | "RWF" | "SAR" | "SBD" | "SCR" | "SDG" | "SEK" | "SGD" | "SHP" | "SLE" | "SOS" | "SRD" | "SSP" | "STN" | "SVC" | "SYP" | "SZL" | "THB" | "TJS" | "TMT" | "TND" | "TOP" | "TRY" | "TTD" | "TWD" | "TZS" | "UAH" | "UGX" | "USD" | "USN" | "UYI" | "UYU" | "UYW" | "UZS" | "VED" | "VES" | "VND" | "VUV" | "WST" | "XAD" | "XAF" | "XAG" | "XAU" | "XBA" | "XBB" | "XBC" | "XBD" | "XCD" | "XCG" | "XDR" | "XOF" | "XPD" | "XPF" | "XPT" | "XSU" | "XTS" | "XUA" | "XXX" | "YER" | "ZAR" | "ZMW" | "ZWG";
      profileId: string;
      value: number;
    };
    RestateEventResponseDto: {
      destinations: components['schemas']["EventCorrectionDto"][];
      eventId: string;
      value: number;
    };
    RetractEventResponseDto: {
      deleted: boolean;
      destinations: components['schemas']["EventCorrectionDto"][];
      eventId: string;
    };
    RetryPostDto: {
      targetIds?: string[];
    };
    RevenueSourceConnectResponseDto: {
      accountId: string;
      accountName: string;
      platformUserId: string;
      redirectUrl?: string;
    };
    ReviewPostDto: {
      comment?: string;
      decision: "approve" | "reject";
      expectedUpdatedAt?: string;
    };
    RevokeConnectedAppResponseDto: {
      clientId: string;
      invalidatedCodes: number;
      revoked: boolean;
      revokedTokens: number;
    };
    RevokeConnectionInviteResponseDto: {
      id: string;
      revoked: boolean;
      status: "revoked";
    };
    RevokeOAuthTokenDto: {
      client_id: string;
      token: string;
      token_type_hint?: "access_token" | "refresh_token";
    };
    RevokeOtherSessionsResultDto: {
      revoked: number;
    };
    RevokeScimTokenResponseDto: {
      id: string;
      revoked: boolean;
      revokedAt: string;
    };
    RfPredictionDto: {
      budget: number | null;
      expiresAt: string | null;
      frequencyCap: number | null;
      impressions: number | null;
      maxBudget: number | null;
      maxReach: number | null;
      minBudget: number | null;
      minReach: number | null;
      predictionId: string;
      reach: number | null;
      startTime: number | null;
      status: number;
      stopTime: number | null;
    };
    RfPredictionEnvelopeDto: {
      adAccountId: string;
      currency: string | null;
      prediction: components['schemas']["RfPredictionDto"];
    };
    RssFeedDto: {
      createdAt: string;
      feedUrl: string;
      id: string;
      includeImage: boolean;
      isActive: boolean;
      lastError: string | null;
      lastItemGuid: string | null;
      lastPolledAt: string | null;
      maxItemsPerPoll: number;
      name: string;
      nextPollAt: string;
      pollIntervalMinutes: number;
      postsCreatedCount: number;
      profileId: string;
      publishMode: "draft" | "queue" | "publish_now";
      queueId: string | null;
      tags: string[];
      targetAccountIds: string[];
      template: string;
      updatedAt: string;
    };
    RssFeedItemDto: {
      createdAt: string;
      errorMessage: string | null;
      feedId: string;
      id: string;
      itemGuid: string;
      link: string;
      postId: string | null;
      publishedAt: string | null;
      status: "created" | "skipped" | "failed";
      title: string;
    };
    RssFeedResponseDto: {
      feed: components['schemas']["RssFeedDto"];
    };
    RsvpCalendarEventDto: {
      accountId: string;
      calendarId?: string;
      comment?: string;
      sendResponse?: boolean;
      status: "accepted" | "declined" | "tentative";
    };
    SalesSettingsDto: {
      _id: string;
      forwardSales: boolean;
      forwardSalesSince: string | null;
      platform: "paddle" | "chargebee" | "whopads";
    };
    SalesSettingsResponseDto: {
      account: components['schemas']["SalesSettingsDto"];
    };
    SalesforceSettingsDto: {
      _id: string;
      createAs: "lead" | "contact";
      environment: "production" | "sandbox";
      installedBy: string | null;
      instanceUrl: string;
      logDeliveryStatus: boolean;
      logMessages: boolean;
      orgId: string;
      orgName: string | null;
      platform: "salesforce";
      reportOpportunitiesToAds: boolean;
      syncContacts: boolean;
      syncIssue: Record<string, unknown> | null;
      useOpportunitiesInResults: boolean;
    };
    SalesforceSettingsResponseDto: {
      account: components['schemas']["SalesforceSettingsDto"];
    };
    ScheduleBroadcastDto: {
      scheduledAt: string;
    };
    ScheduleEmailMessageRequestDto: {
      accountId: string;
      appendSignature?: boolean;
      attachments?: components['schemas']["EmailAttachmentInputDto"][];
      bcc?: components['schemas']["EmailAddressDto"][];
      cc?: components['schemas']["EmailAddressDto"][];
      draftId?: string;
      from?: string;
      fromName?: string;
      headers?: Record<string, string>;
      holdAsDraft?: boolean;
      html?: string;
      metadata?: Record<string, string>;
      mode?: "reply" | "replyAll";
      replyTo?: components['schemas']["EmailAddressDto"][];
      replyToMessageId?: string;
      scheduledFor: string;
      signatureId?: string;
      subject?: string;
      text?: string;
      to?: components['schemas']["EmailAddressDto"][];
      trackLinks?: boolean;
      trackOpens?: boolean;
      trackReplies?: boolean;
    };
    ScheduledEmailDto: {
      accountId: string;
      createdAt: string;
      draftId: string | null;
      error: string | null;
      holdAsDraft: boolean;
      id: string;
      metadata: Record<string, string> | null;
      replyToMessageId: string | null;
      scheduledFor: string;
      sentAt: string | null;
      sentMessageId: string | null;
      sentThreadId: string | null;
      status: "scheduled" | "sending" | "sent" | "failed" | "cancelled";
      subject: string | null;
      to: components['schemas']["EmailAddressDto"][];
    };
    ScheduledEmailListResponseDto: {
      data: components['schemas']["ScheduledEmailDto"][];
      pagination: components['schemas']["EmailCursorPaginationDto"];
    };
    ScheduledEmailResponseDto: {
      data: components['schemas']["ScheduledEmailDto"];
    };
    ScimAuthenticationSchemeDto: {
      description: string;
      name: string;
      primary: boolean;
      specUri: string;
      type: string;
    };
    ScimBulkSupportDto: {
      maxOperations: number;
      maxPayloadSize: number;
      supported: boolean;
    };
    ScimEmailDto: {
      primary?: boolean;
      type?: string;
      value: string;
    };
    ScimErrorDto: {
      detail: string;
      schemas: string[];
      scimType?: string;
      status: string;
    };
    ScimFilterSupportDto: {
      maxResults: number;
      supported: boolean;
    };
    ScimMetaDto: {
      created?: string;
      lastModified?: string;
      location: string;
      resourceType: string;
    };
    ScimNameDto: {
      familyName?: string;
      formatted?: string;
      givenName?: string;
    };
    ScimPatchOpDto: {
      Operations: components['schemas']["ScimPatchOperationDto"][];
      schemas: string[];
    };
    ScimPatchOperationDto: {
      op: "add" | "replace" | "remove";
      path?: string;
      value?: boolean | string | Record<string, unknown>;
    };
    ScimResourceTypeDto: {
      description: string;
      endpoint: string;
      id: string;
      meta: components['schemas']["ScimMetaDto"];
      name: string;
      schema: string;
      schemas: string[];
    };
    ScimResourceTypeListResponseDto: {
      Resources: components['schemas']["ScimResourceTypeDto"][];
      itemsPerPage: number;
      schemas: string[];
      startIndex: number;
      totalResults: number;
    };
    ScimSchemaAttributeDto: {
      caseExact: boolean;
      description: string;
      multiValued: boolean;
      mutability: string;
      name: string;
      required: boolean;
      returned: string;
      type: string;
      uniqueness: string;
    };
    ScimSchemaListResponseDto: {
      Resources: components['schemas']["ScimSchemaResourceDto"][];
      itemsPerPage: number;
      schemas: string[];
      startIndex: number;
      totalResults: number;
    };
    ScimSchemaResourceDto: {
      attributes: components['schemas']["ScimSchemaAttributeDto"][];
      description: string;
      id: string;
      meta: components['schemas']["ScimMetaDto"];
      name: string;
    };
    ScimServiceProviderConfigDto: {
      authenticationSchemes: components['schemas']["ScimAuthenticationSchemeDto"][];
      bulk: components['schemas']["ScimBulkSupportDto"];
      changePassword: components['schemas']["ScimSupportedFeatureDto"];
      documentationUri: string;
      etag: components['schemas']["ScimSupportedFeatureDto"];
      filter: components['schemas']["ScimFilterSupportDto"];
      meta: components['schemas']["ScimMetaDto"];
      patch: components['schemas']["ScimSupportedFeatureDto"];
      schemas: string[];
      sort: components['schemas']["ScimSupportedFeatureDto"];
    };
    ScimSupportedFeatureDto: {
      supported: boolean;
    };
    ScimTokenCreatedDto: {
      createdAt: string;
      id: string;
      label: string;
      token: string;
      tokenPrefix: string;
    };
    ScimTokenListDto: {
      tokens: components['schemas']["ScimTokenMetadataDto"][];
    };
    ScimTokenMetadataDto: {
      createdAt: string;
      createdByUserId: string | null;
      id: string;
      label: string;
      lastUsedAt: string | null;
      revokedAt: string | null;
      tokenPrefix: string;
    };
    ScimUserDto: {
      active: boolean;
      displayName?: string;
      emails: components['schemas']["ScimEmailDto"][];
      externalId?: string;
      id: string;
      meta: components['schemas']["ScimMetaDto"];
      name?: components['schemas']["ScimNameDto"];
      schemas: string[];
      userName: string;
    };
    ScimUserListResponseDto: {
      Resources: components['schemas']["ScimUserDto"][];
      itemsPerPage: number;
      schemas: string[];
      startIndex: number;
      totalResults: number;
    };
    SearchConsoleFilterDto: {
      dimension: "query" | "page" | "country" | "device" | "searchAppearance" | "brandedClassification";
      expression: string;
      operator?: "equals" | "notEquals" | "contains" | "notContains" | "includingRegex" | "excludingRegex";
    };
    SearchConsoleFilterGroupDto: {
      filterLists?: components['schemas']["SearchConsoleFilterListDto"][];
      filters?: components['schemas']["SearchConsoleFilterDto"][];
      groupType?: "and";
    };
    SearchConsoleFilterListDto: {
      dimension: "country" | "device";
      expressions: string[];
    };
    SearchConsolePaginationDto: {
      hasMore: boolean;
      nextStartRow: number | null;
    };
    SearchConsoleRowDto: {
      clicks: number;
      ctr: number;
      impressions: number;
      keys?: string[];
      position: number;
    };
    SearchConsoleSearchAnalyticsMetaDto: {
      accountId: string;
      aggregationType: string | null;
      firstIncompleteDate: string | null;
      firstIncompleteHour: string | null;
      fromDate: string;
      siteUrl: string;
      toDate: string;
    };
    SearchConsoleSearchAnalyticsRequestDto: {
      accountId: string;
      aggregationType?: "auto" | "byPage" | "byProperty" | "byNewsShowcasePanel";
      dataState?: "final" | "all" | "hourly_all";
      dimensionFilterGroups?: components['schemas']["SearchConsoleFilterGroupDto"][];
      dimensions?: Array<"date" | "hour" | "query" | "page" | "country" | "device" | "searchAppearance" | "brandedClassification">;
      fromDate?: string;
      rowLimit?: number;
      startRow?: number;
      toDate?: string;
      type?: "web" | "image" | "video" | "news" | "discover" | "googleNews" | "webMultimodal";
    };
    SearchConsoleSearchAnalyticsResponseDto: {
      data: components['schemas']["SearchConsoleRowDto"][];
      meta: components['schemas']["SearchConsoleSearchAnalyticsMetaDto"];
      pagination: components['schemas']["SearchConsolePaginationDto"];
    };
    SearchConsoleSiteMetaDto: {
      accountId: string;
      siteUrl: string;
    };
    SearchConsoleSitemapContentDto: {
      indexed?: string;
      submitted?: string;
      type?: string;
    };
    SearchConsoleSitemapDto: {
      contents?: components['schemas']["SearchConsoleSitemapContentDto"][];
      errors?: string;
      isPending?: boolean;
      isSitemapsIndex?: boolean;
      lastDownloaded?: string;
      lastSubmitted?: string;
      path: string;
      type?: string;
      warnings?: string;
    };
    SearchConsoleSitemapsResponseDto: {
      data: components['schemas']["SearchConsoleSitemapDto"][];
      meta: components['schemas']["SearchConsoleSiteMetaDto"];
    };
    SearchConsoleUrlInspectionDataDto: {
      inspectionUrl: string;
      result: Record<string, unknown>;
    };
    SearchConsoleUrlInspectionRequestDto: {
      accountId: string;
      inspectionUrl: string;
      languageCode?: string;
    };
    SearchConsoleUrlInspectionResponseDto: {
      data: components['schemas']["SearchConsoleUrlInspectionDataDto"];
      meta: components['schemas']["SearchConsoleSiteMetaDto"];
    };
    SearchGoogleBusinessLocationsDto: {
      location?: {
        storefrontAddress?: Record<string, unknown>;
        title?: string;
      };
      pageSize?: number;
      query?: string;
    };
    SelectedFacebookPageDto: {
      id: string;
      name: string;
    };
    SelectedGoogleBusinessLocationDto: {
      id: string;
      name: string;
    };
    SendAdConversionsDto: {
      accountId: string;
      adAccountId: string;
      consent?: components['schemas']["AdConversionConsentDto"];
      destinationId: string;
      events: components['schemas']["AdConversionEventDto"][];
      testCode?: string;
    };
    SendAdConversionsResponseDto: {
      eventsFailed: number;
      eventsReceived: number;
      failures: components['schemas']["AdConversionFailureDto"][];
      platform: "metaads";
      traceId?: string;
    };
    SendEmailDraftRequestDto: {
      accountId: string;
      sendAt?: string;
    };
    SendEmailRequestDto: {
      accountId: string;
      appendSignature?: boolean;
      attachments?: components['schemas']["EmailAttachmentInputDto"][];
      bcc?: components['schemas']["EmailAddressDto"][];
      cc?: components['schemas']["EmailAddressDto"][];
      from?: string;
      fromName?: string;
      headers?: Record<string, string>;
      holdAsDraft?: boolean;
      html?: string;
      metadata?: Record<string, string>;
      replyTo?: components['schemas']["EmailAddressDto"][];
      scheduledFor?: string;
      signatureId?: string;
      subject: string;
      text?: string;
      to: components['schemas']["EmailAddressDto"][];
      trackLinks?: boolean;
      trackOpens?: boolean;
      trackReplies?: boolean;
    };
    SendEventsConsentDropDto: {
      eventId: string;
      eventIndex: number;
      reason: "consent_denied" | "consent_missing";
    };
    SendEventsDestinationResultDto: {
      accountId: string;
      destinationId: string;
      drops: components['schemas']["SendEventsConsentDropDto"][];
      error?: string;
      eventsDropped: number;
      eventsFailed: number;
      eventsSent: number;
      eventsSkipped: number;
      failures: components['schemas']["SendEventsFailureDto"][];
      platform: "metaads" | "klaviyo" | "mailchimp" | "attentive" | "impact" | "awin" | "taboolaads" | "outbrainads" | "tradedeskads" | "linkedinads" | "campaignmanager360" | "amazonads" | "redditads" | "snapchatads" | "microsoftads" | "customendpoint" | "spotifyads" | "quoraads" | "nextdoorads" | "criteoads" | "adrollads" | "applovinads" | "pinterestads" | "googleads" | "tiktokads" | "xads" | "openaiads";
      retrying?: boolean;
      skipped: components['schemas']["SendEventsSkippedEventDto"][];
      traceId?: string;
    };
    SendEventsDto: {
      consent?: components['schemas']["EventConsentDto"];
      destinations?: components['schemas']["EventDestinationInputDto"][];
      events: components['schemas']["EventInputDto"][];
      mode?: "sync" | "async";
      profileId: string;
      testCode?: string;
      test_event_code?: string;
    };
    SendEventsFailureDto: {
      code: string;
      eventId: string;
      eventIndex: number;
      message: string;
    };
    SendEventsResponseDto: {
      destinations: components['schemas']["SendEventsDestinationResultDto"][];
      eventsReceived: number;
      queuedDestinations: number;
      stored: boolean;
      testCode: string | null;
      warnings?: components['schemas']["SendEventsWarningDto"][];
    };
    SendEventsSkippedEventDto: {
      eventId: string;
      eventIndex: number;
    };
    SendEventsWarningDto: {
      code: "no_destination";
      message: string;
    };
    SendSmsMessageDto: {
      body: string;
      from: string;
      profileId: string;
      to: string;
    };
    SendTrackingSiteInstallEmailDto: {
      to: string;
    };
    SendWhatsAppConversionRequestDto: {
      accountId: string;
      contentIds?: string[];
      conversationId?: string;
      currency?: string;
      email?: string;
      eventId: string;
      eventName: "LeadSubmitted" | "Purchase" | "AddToCart" | "InitiateCheckout" | "ViewContent";
      eventTime?: number;
      externalId?: string;
      phoneE164?: string;
      testCode?: string;
      value?: number;
    };
    SendWhatsAppConversionResponseDto: {
      eventsFailed: number;
      eventsReceived: number;
      failures: components['schemas']["WhatsAppConversionFailureDto"][];
      platform: "metaads";
      traceId: string;
    };
    SendWhatsAppFlowMessageDto: {
      accountId: string;
      body: string;
      draft?: boolean;
      flow_action?: "navigate" | "data_exchange";
      flow_action_payload?: components['schemas']["WhatsAppFlowActionPayloadDto"];
      flow_cta: string;
      flow_id: string;
      flow_token?: string;
      footer?: string;
      header?: components['schemas']["WhatsAppFlowHeaderDto"];
      to: string;
    };
    SendWhatsAppFlowMessageResponseDto: {
      messageId: string;
      success: true;
    };
    SequenceDeleteResponseDto: {
      message: string;
      success: true;
    };
    SequenceDetailDto: {
      accountId: string;
      createdAt: string;
      description: string | null;
      exitOnReply: boolean;
      exitOnUnsubscribe: boolean;
      id: string;
      name: string;
      platform: string;
      profileId: string;
      status: "draft" | "active" | "paused";
      stepCount: number;
      steps: components['schemas']["SequenceStepDto"][];
      updatedAt: string;
    };
    SequenceDto: {
      accountId: string;
      createdAt: string;
      description: string | null;
      exitOnReply: boolean;
      exitOnUnsubscribe: boolean;
      id: string;
      name: string;
      platform: string;
      profileId: string;
      status: "draft" | "active" | "paused";
      stepCount: number;
      updatedAt: string;
    };
    SequenceEnrollmentDto: {
      channelId: string | null;
      contactId: string;
      createdAt: string;
      currentStepOrder: number;
      exitReason: "manual" | "replied" | "unsubscribed" | "blocked" | "no_channel" | "failed" | null;
      exitedAt: string | null;
      id: string;
      lastStepAt: string | null;
      nextRunAt: string | null;
      sequenceId: string;
      status: "active" | "completed" | "exited" | "paused";
      updatedAt: string;
    };
    SequenceEnrollmentErrorDto: {
      code: string;
      contactId: string;
      message: string;
    };
    SequenceEnrollmentListResponseDto: {
      enrollments: components['schemas']["SequenceEnrollmentDto"][];
      pagination: components['schemas']["SequencePaginationDto"];
      success: true;
    };
    SequenceEnrollmentSkipDto: {
      code: string;
      contactId: string;
      enrollmentId?: string;
      message: string;
    };
    SequenceListResponseDto: {
      pagination: components['schemas']["SequencePaginationDto"];
      sequences: components['schemas']["SequenceDto"][];
      success: true;
    };
    SequencePaginationDto: {
      hasMore: boolean;
      limit: number;
      skip: number;
      total: number;
    };
    SequenceResponseDto: {
      sequence: components['schemas']["SequenceDetailDto"];
      success: true;
    };
    SequenceStepDto: {
      createdAt: string;
      delayMinutes: number;
      id: string;
      message: string | null;
      name: string | null;
      order: number;
      template: Record<string, unknown> | null;
      updatedAt: string;
    };
    SequenceStepInputDto: {
      delayMinutes?: number;
      message?: string;
      name?: string;
      template?: Record<string, unknown>;
    };
    SessionIdentityDto: {
      mode: "live";
      role: "owner" | "admin" | "billing_admin" | "member" | "read_only";
      team: components['schemas']["AuthTeamDto"];
      user: components['schemas']["AuthUserDto"];
    };
    SetContactFieldValueDto: {
      value: string | number | boolean;
    };
    SetFacebookMessengerMenuDto: {
      persistent_menu: components['schemas']["FacebookMessengerMenuItemDto"][];
    };
    SetImessageSubscriptionDto: {
      accountId: string;
      conversationId: string;
      subscribed: boolean;
    };
    SetInstagramIceBreakersDto: {
      ice_breakers: components['schemas']["InstagramIceBreakerDto"][];
    };
    SetMeAiProviderKeyDto: {
      apiKey: string;
    };
    SetMessengerGreetingDto: {
      greeting: components['schemas']["MessengerGreetingDto"][];
    };
    SetMessengerIceBreakersDto: {
      ice_breakers: components['schemas']["MessengerIceBreakerLocaleDto"][];
    };
    SetPinterestDefaultBoardDto: {
      defaultBoardId: string;
      defaultBoardName?: string;
    };
    SetPostCommentsEnabledDto: {
      accountId?: string;
      enabled: boolean;
      platform: string;
    };
    SetRedditDefaultSubredditDto: {
      defaultSubreddit: string;
    };
    SetTelegramCommandsDto: {
      commands: components['schemas']["TelegramCommandDto"][];
    };
    SetThreadControlDto: {
      accountId: string;
      action: "release" | "take" | "pass" | "request";
      metadata?: string;
      targetAppId?: string;
    };
    SetWhatsAppConversationalAutomationDto: {
      accountId: string;
      commands?: components['schemas']["WhatsAppSlashCommandDto"][];
      enable_welcome_message?: boolean;
      prompts?: string[];
    };
    SetWhatsAppFlowsEncryptionKeyDto: {
      accountId: string;
      businessPublicKey: string;
    };
    SetWhatsAppUsernameDto: {
      accountId: string;
      transferAction?: "none" | "force_transfer";
      username: string;
    };
    SetWhatsAppUsernameResponseDto: {
      status: "approved" | "reserved" | "none";
      success: true;
      username: string;
    };
    SetYoutubeDefaultPlaylistDto: {
      defaultPlaylistId: string;
      defaultPlaylistName?: string;
    };
    ShareCardAccountSubjectDto: {
      displayName: string | null;
      kind: "account";
      platform: string;
      username: string;
    };
    ShareCardExposureDto: {
      metric: "views" | "impressions" | "mixed";
      value: number;
    };
    ShareCardFollowersDto: {
      gained: number;
      total: number;
    };
    ShareCardInteractionsDto: {
      clicks: number;
      comments: number;
      likes: number;
      reach: number;
      saves: number;
      shares: number;
    };
    ShareCardPeriodDto: {
      fromDate: string;
      toDate: string;
    };
    ShareCardPlatformDto: {
      engagementRate: number;
      exposure: components['schemas']["ShareCardPlatformExposureDto"];
      followersGained: number;
      platform: string;
      postsPublished: number;
    };
    ShareCardPlatformExposureDto: {
      metric: "views" | "impressions";
      value: number;
    };
    ShareCardTopPostDto: {
      platform: string;
      publishedAt: string;
      thumbnailUrl: string | null;
      views: number;
    };
    ShareCardWorkspaceSubjectDto: {
      accountCount: number;
      kind: "workspace";
      name: string | null;
      platforms: components['schemas']["ShareCardPlatformDto"][];
    };
    ShareTrackingTagDto: {
      adAccountId: string;
    };
    ShareTrackingTagResponseDto: {
      ok: boolean;
      platform: "metaads" | "pinterestads" | "tiktokads" | "xads";
    };
    ShopifyBillingDto: {
      capReached: boolean;
      cappedAmountCents: number;
      connectedAccounts: number;
      freeAccounts: number;
      periodEnd: string | null;
      periodStart: string | null;
      shop: string;
      status: "PENDING" | "ACTIVE" | "DECLINED" | "EXPIRED" | "FROZEN" | "CANCELLED" | null;
      test: boolean;
      unitCents: number;
      usedCents: number;
    };
    ShopifyBlogArticleCreateDto: {
      author?: string;
      bodyHtml?: string;
      excerpt?: string;
      fieldData?: Record<string, unknown>;
      handle?: string;
      image?: components['schemas']["ShopifyBlogImageDto"];
      isPublished?: boolean;
      publishDate?: string;
      seo?: components['schemas']["ShopifyBlogSeoDto"];
      tags?: string[];
      title: string;
    };
    ShopifyBlogArticleDto: {
      author: string | null;
      blogId: string;
      bodyHtml: string | null;
      createdAt: string | null;
      excerpt: string | null;
      handle: string;
      id: string;
      image: components['schemas']["ShopifyBlogImageDto"] | null;
      isPublished: boolean;
      platform: "shopify" | "wordpress" | "wix" | "webflow";
      publishDate?: string | null;
      publishedAt: string | null;
      status?: "publish" | "future" | "draft" | "pending" | "private";
      tags: string[];
      title: string;
      updatedAt: string | null;
      url?: string | null;
    };
    ShopifyBlogArticleListResponseDto: {
      articles: components['schemas']["ShopifyBlogArticleSummaryDto"][];
      nextCursor: string | null;
      platform: "shopify" | "wordpress" | "wix" | "webflow";
    };
    ShopifyBlogArticleResponseDto: {
      article: components['schemas']["ShopifyBlogArticleDto"];
      platform: "shopify" | "wordpress" | "wix" | "webflow";
    };
    ShopifyBlogArticleSummaryDto: {
      author: string | null;
      blogId: string;
      bodyHtml?: string | null;
      createdAt: string | null;
      excerpt: string | null;
      handle: string;
      id: string;
      image: components['schemas']["ShopifyBlogImageDto"] | null;
      isPublished: boolean;
      platform: "shopify" | "wordpress" | "wix" | "webflow";
      publishDate?: string | null;
      publishedAt: string | null;
      status?: "publish" | "future" | "draft" | "pending" | "private";
      tags: string[];
      title: string;
      updatedAt: string | null;
      url?: string | null;
    };
    ShopifyBlogArticleWriteDto: {
      author?: string;
      bodyHtml?: string;
      excerpt?: string;
      fieldData?: Record<string, unknown>;
      handle?: string;
      image?: components['schemas']["ShopifyBlogImageDto"];
      isPublished?: boolean;
      publishDate?: string;
      seo?: components['schemas']["ShopifyBlogSeoDto"];
      tags?: string[];
      title?: string;
    };
    ShopifyBlogCreateDto: {
      handle?: string;
      title: string;
    };
    ShopifyBlogDto: {
      handle: string;
      id: string;
      platform: "shopify" | "wordpress" | "wix" | "webflow";
      title: string;
    };
    ShopifyBlogImageDto: {
      altText?: string | null;
      url: string;
    };
    ShopifyBlogListResponseDto: {
      blogs: components['schemas']["ShopifyBlogDto"][];
      nextCursor: string | null;
      platform: "shopify" | "wordpress" | "wix" | "webflow";
    };
    ShopifyBlogResponseDto: {
      blog: components['schemas']["ShopifyBlogDto"];
      platform: "shopify" | "wordpress" | "wix" | "webflow";
    };
    ShopifyBlogSeoDto: {
      description?: string;
      title?: string;
    };
    ShopifyBlogUpdateDto: {
      handle?: string;
      title?: string;
    };
    ShopifyConnectedAccountDto: {
      _id: string;
      displayName: string;
      platform: "shopify";
      profileId: string;
      username: string;
    };
    ShopifyInstallClaimPreviewDto: {
      existingAccountId: string | null;
      existingProfileId: string | null;
      expiresAt: string;
      shop: string;
    };
    ShopifyInstallClaimPreviewRequestDto: {
      claimToken: string;
    };
    ShopifyInstallClaimRequestDto: {
      claimToken: string;
      profileId: string;
    };
    ShopifyOAuthAuthorizeResponseDto: {
      authUrl: string;
      state: string;
    };
    ShopifyTokenConnectDto: {
      accessToken: string;
      profileId: string;
      shop: string;
    };
    ShopifyTokenConnectResponseDto: {
      account: components['schemas']["ShopifyConnectedAccountDto"];
    };
    ShuffleQueueResponseDto: {
      posts: components['schemas']["ShuffledQueuePostDto"][];
      queueId: string;
      shuffledCount: number;
    };
    ShuffledQueuePostDto: {
      id: string;
      scheduledAt: string;
    };
    SipTrunkCredentialsDto: {
      password: string;
      sipDomain: string;
      username: string;
    };
    SipTrunkDto: {
      attachedNumbers: string[];
      createdAt: string;
      id: string;
      inboundEnabled: boolean;
      name: string;
      outboundEnabled: boolean;
      profileId: string;
      providerConnectionId: string;
      sipDomain: string;
      sipUsername: string;
      status: "active" | "deleted";
      updatedAt: string;
    };
    SipTrunkListDto: {
      count: number;
      sipTrunks: components['schemas']["SipTrunkDto"][];
    };
    SipTrunkNumberAttachmentResponseDto: {
      attached: boolean;
      phoneNumberId: string;
      sipTrunk: components['schemas']["SipTrunkDto"];
      sipTrunkId: string;
    };
    SlackChannelDto: {
      id: string;
      isMember: boolean;
      isPrivate: boolean;
      name: string;
    };
    SlackChannelPickerDto: {
      channels: components['schemas']["SlackChannelDto"][];
      team: components['schemas']["SlackWorkspaceDto"];
    };
    SlackInboxMessageDataDto: {
      conversationId: string;
      message: string;
      messageId: string;
      sentAt: string;
    };
    SlackInboxMessageInputDto: {
      accountId: string;
      message: string;
      replyMarkup?: components['schemas']["InboxMessageReplyMarkupDto"];
      replyTo?: string;
    };
    SlackInboxMessageResponseDto: {
      data: components['schemas']["SlackInboxMessageDataDto"];
      success: true;
    };
    SlackMemberDto: {
      id: string;
      name: string;
      picture: string | null;
      username: string | null;
    };
    SlackMemberPageDto: {
      hasMore: boolean;
      members: components['schemas']["SlackMemberDto"][];
      nextCursor: string | null;
    };
    SlackSettingsAccountDto: {
      _id: string;
      channelId: string | null;
      channelName: string | null;
      channelType: "public" | "private" | null;
      defaultIconUrl: string | null;
      defaultUsername: string | null;
      displayName: string | null;
      platform: "slack";
      teamId: string | null;
      teamName: string | null;
    };
    SlackSettingsResponseDto: {
      account: components['schemas']["SlackSettingsAccountDto"];
    };
    SlackWorkspaceDto: {
      icon: string | null;
      id: string;
      name: string | null;
    };
    SmartPlusAdVerdictDto: {
      appealRejectReasons: string[];
      appealStatus: string | null;
      passedLocations: string[];
      rawReviewStatus: string | null;
      rejectReasons: string[];
      rejections: components['schemas']["SmartPlusRejectionDto"][];
      reviewStatus: "approved" | "partially_approved" | "rejected" | "unknown";
    };
    SmartPlusCountsDto: {
      failed: number;
      fresh: number;
      pending: number;
      stale: number;
    };
    SmartPlusErrorDto: {
      message: string;
      tiktokCode: number | null;
    };
    SmartPlusFailedDto: {
      adGroupId: string | null;
      campaignId: string | null;
      error: components['schemas']["SmartPlusErrorDto"];
      refusedAt: string | null;
      smartPlusAdId: string;
    };
    SmartPlusListingDto: {
      error: components['schemas']["SmartPlusErrorDto"] | null;
      readAt: string;
      source: "fresh" | "fallback";
    };
    SmartPlusMaterialReviewDto: {
      adMaterialId: string;
      materialType: "spark_post" | "video" | "carousel" | "catalog_carousel" | null | null;
      name: string | null;
      operationStatus: string | null;
      passedLocations: string[];
      rawReviewStatus: string | null;
      rejectReasons: string[];
      rejections: components['schemas']["SmartPlusRejectionDto"][];
      reviewStatus: "approved" | "partially_approved" | "rejected" | "unknown";
      tiktokItemId: string | null;
      videoId: string | null;
    };
    SmartPlusMetricsDto: {
      addPaymentInfo: number | null;
      addToCart: number | null;
      clicks: number | null;
      cpc: number | null;
      holdRate?: number | null;
      hookRate?: number | null;
      impressions: number | null;
      initiateCheckout: number | null;
      purchaseValue: number | null;
      purchases: number | null;
      roas: number | null;
      spend: number | null;
      videoViews2s?: number | null;
      videoViews6s?: number | null;
    };
    SmartPlusRejectedContentDto: {
      imageId: string | null;
      musicId: string | null;
      text: string | null;
      type: string | null;
      videoId: string | null;
    };
    SmartPlusRejectionDto: {
      content: components['schemas']["SmartPlusRejectedContentDto"] | null;
      forbiddenAges: string[];
      forbiddenLocations: string[];
      forbiddenPlacements: string[];
      reasons: string[];
      suggestion: string | null;
    };
    SmartPlusReportDto: {
      adAccountId: string;
      endDate: string;
      level: "ad" | "adGroup";
      missingRows: number;
      page: number;
      pageSize: number;
      rows: components['schemas']["SmartPlusReportRowDto"][];
      startDate: string;
      totalPages: number;
      totalRows: number;
    };
    SmartPlusReportRowDto: {
      adGroupId: string | null;
      materialId: string;
      materialType: string | null;
      metrics: components['schemas']["SmartPlusMetricsDto"];
      name: string | null;
      smartPlusAdId: string | null;
      tiktokItemId: string | null;
    };
    SmartPlusReviewDto: {
      adId: string;
      materials: components['schemas']["SmartPlusMaterialReviewDto"][];
      platform: "tiktok";
      platformAdId: string;
      readAt: string;
      review: components['schemas']["SmartPlusAdVerdictDto"] | null;
      smartPlusAdId: string;
    };
    SmartPlusReviewItemDto: {
      adGroupId: string | null;
      campaignId: string | null;
      materials: components['schemas']["SmartPlusMaterialReviewDto"][];
      readAt: string;
      review: components['schemas']["SmartPlusAdVerdictDto"] | null;
      smartPlusAdId: string;
    };
    SmartPlusReviewListDto: {
      adAccountId: string;
      allFresh: boolean;
      counts: components['schemas']["SmartPlusCountsDto"];
      failedSmartPlusAds: components['schemas']["SmartPlusFailedDto"][];
      includeDeleted: boolean;
      incomplete: boolean;
      items: components['schemas']["SmartPlusReviewItemDto"][];
      listing: components['schemas']["SmartPlusListingDto"];
      maxAgeSeconds: number;
      oldestReadAt: string | null;
      page: number;
      pageSize: number;
      pendingSmartPlusAdIds: string[];
      refreshState: "ok" | "paused" | "refused" | "error";
      retryAfterSeconds: number | null;
      reviewError: components['schemas']["SmartPlusErrorDto"] | null;
      totalPages: number;
      totalSmartPlusAds: number;
    };
    SmsBrandDto: {
      assignedCampaignsCount: number | null;
      brandId: string;
      city: string | null;
      companyName: string | null;
      country: string;
      createdAt: string | null;
      displayName: string;
      ein: string | null;
      email: string | null;
      entityType: "PRIVATE_PROFIT" | "PUBLIC_PROFIT" | "NON_PROFIT" | "GOVERNMENT" | "SOLE_PROPRIETOR";
      failureReasons: string | null;
      identityStatus: "VERIFIED" | "UNVERIFIED" | "SELF_DECLARED" | "VETTED_VERIFIED" | null;
      isReseller: boolean;
      mock: boolean;
      phone: string | null;
      postalCode: string | null;
      state: string | null;
      status: "OK" | "REGISTRATION_PENDING" | "REGISTRATION_FAILED";
      street: string | null;
      tcrBrandId: string | null;
      updatedAt: string | null;
      vertical: string;
      website: string | null;
    };
    SmsBrandListDto: {
      page: number;
      records: components['schemas']["SmsBrandSummaryDto"][];
      totalRecords: number;
    };
    SmsBrandResponseDto: {
      brand: components['schemas']["SmsBrandDto"];
    };
    SmsBrandSummaryDto: {
      assignedCampaignsCount: number | null;
      brandId: string;
      companyName: string | null;
      createdAt: string | null;
      displayName: string;
      email: string | null;
      entityType: "PRIVATE_PROFIT" | "PUBLIC_PROFIT" | "NON_PROFIT" | "GOVERNMENT" | "SOLE_PROPRIETOR";
      failureReasons: string | null;
      identityStatus: "VERIFIED" | "UNVERIFIED" | "SELF_DECLARED" | "VETTED_VERIFIED" | null;
      status: "OK" | "REGISTRATION_PENDING" | "REGISTRATION_FAILED";
      tcrBrandId: string | null;
      updatedAt: string | null;
      website: string | null;
    };
    SmsCampaignDto: {
      ageGated: boolean;
      brandId: string;
      campaignId: string;
      campaignStatus: "TCR_PENDING" | "TCR_SUSPENDED" | "TCR_EXPIRED" | "TCR_ACCEPTED" | "TCR_FAILED" | "TELNYX_ACCEPTED" | "TELNYX_FAILED" | "MNO_PENDING" | "MNO_ACCEPTED" | "MNO_REJECTED" | "MNO_PROVISIONED" | "MNO_PROVISIONING_FAILED";
      createDate: string | null;
      description: string;
      directLending: boolean;
      embeddedLink: boolean;
      embeddedPhone: boolean;
      failureReasons: string | null;
      helpMessage: string | null;
      messageFlow: string | null;
      mock: boolean;
      numberPool: boolean;
      sample1: string | null;
      sample2: string | null;
      subUsecases: string[];
      submissionStatus: "CREATED" | "FAILED" | "PENDING";
      subscriberHelp: boolean;
      subscriberOptin: boolean;
      subscriberOptout: boolean;
      tcrCampaignId: string | null;
      termsAndConditions: boolean;
      usecase: string;
    };
    SmsCampaignListDto: {
      page: number;
      records: components['schemas']["SmsCampaignDto"][];
      totalRecords: number;
    };
    SmsCampaignResponseDto: {
      campaign: components['schemas']["SmsCampaignDto"];
    };
    SmsCarrierOptOutDto: {
      createdAt: string | null;
      from: string;
      keyword: string | null;
      messagingProfileId: string | null;
      to: string;
    };
    SmsCarrierOptOutListDto: {
      data: components['schemas']["SmsCarrierOptOutDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    SmsMessageDto: {
      body: string;
      createdAt: string;
      encoding: "gsm7" | "ucs2";
      errorCode: string | null;
      from: string;
      id: string;
      profileId: string;
      providerMessageId: string | null;
      segments: number;
      sentAt: string | null;
      status: "queued" | "sent" | "failed";
      to: string;
    };
    SmsMessageListDto: {
      data: components['schemas']["SmsMessageDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    SmsNumberLookupResponseDto: {
      carrierName: string | null;
      lineType: "mobile" | "landline" | "voip" | "toll-free" | "unknown";
      phoneNumber: string;
      smsReachable: boolean;
    };
    SmsOptOutItemDto: {
      from: string | null;
      keyword: string | null;
      optedOutAt: string | null;
      phoneNumber: string;
      source: "api" | "inbound_stop" | null;
    };
    SmsOptOutRequestDto: {
      from: string;
      keyword?: string;
      phone: string;
    };
    SmsSenderIdDto: {
      alphanumericSenderId: string;
      id: string;
      messagingProfileId: string;
      organizationId: string | null;
      usLongCodeFallback: string | null;
    };
    SmsSenderIdListDto: {
      meta: components['schemas']["SmsSenderIdPageMetaDto"];
      senderIds: components['schemas']["SmsSenderIdDto"][];
    };
    SmsSenderIdPageMetaDto: {
      pageNumber: number;
      pageSize: number;
      totalPages: number;
      totalResults: number;
    };
    SmsSenderIdResponseDto: {
      senderId: components['schemas']["SmsSenderIdDto"];
    };
    SmsUsageByDirectionDto: {
      inbound: components['schemas']["SmsUsageDirectionDto"];
      outbound: components['schemas']["SmsUsageDirectionDto"];
    };
    SmsUsageDirectionDto: {
      deliveredMessages: number;
      estimatedCostUsd: number;
      failedMessages: number;
      totalMessages: number;
      totalSegments: number;
    };
    SmsUsageSummaryDto: {
      byDirection: components['schemas']["SmsUsageByDirectionDto"];
      deliveredMessages: number;
      estimatedCostUsd: number;
      failedMessages: number;
      period: components['schemas']["TelephonyUsagePeriodDto"];
      totalMessages: number;
      totalSegments: number;
    };
    SnapchatAdsCredentialsRequestDto: {
      accessToken: string;
      name?: string;
      pixelId: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    SnapchatAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      pixelId: string;
      redirectUrl?: string;
    };
    SnapchatInsightRangeDto: {
      since: string;
      until: string;
    };
    SnapchatProfileSelectionAccountDto: {
      accountId?: string;
      displayName?: string;
      isActive?: boolean;
      platform?: "snapchat";
      profilePicture?: string;
      publicProfileName?: string;
      username?: string;
    };
    SnapchatProfileSelectionCompleteResponseDto: {
      account?: components['schemas']["SnapchatProfileSelectionAccountDto"];
      message?: string;
      redirect_url?: string;
    };
    SnapchatProfileSelectionRequestDto: {
      expiresIn?: number;
      profileId: string;
      redirect_url?: string;
      refreshToken?: string;
      selectedPublicProfile: components['schemas']["SnapchatSelectedPublicProfileRequestDto"];
      tempToken: string;
      userProfile: Record<string, unknown>;
    };
    SnapchatProfileSelectionResponseDto: {
      publicProfiles?: components['schemas']["SnapchatSelectablePublicProfileDto"][];
    };
    SnapchatPublicProfileInsightsResponseDto: {
      accountId: string;
      dataDelay: string;
      dateRange: components['schemas']["SnapchatInsightRangeDto"];
      metricType: "time_series" | "total_value";
      metrics: Record<string, {
        total: number;
        values?: {
          date: string;
          value: number;
        }[];
      }>;
      platform: "snapchat";
      success: true;
      unavailableMetrics?: components['schemas']["SnapchatUnavailableMetricDto"][];
    };
    SnapchatSelectablePublicProfileDto: {
      display_name?: string;
      id?: string;
      profile_image_url?: string;
      subscriber_count?: number;
      username?: string;
    };
    SnapchatSelectedPublicProfileRequestDto: {
      display_name: string;
      id: string;
      profile_image_url?: string;
      subscriber_count?: number;
      username?: string;
    };
    SnapchatUnavailableMetricDto: {
      message: string;
      metric: string;
      reason: "no_data";
    };
    SocialLocationDto: {
      address: string | null;
      city: string | null;
      country: string | null;
      id: string;
      latitude: number | null;
      longitude: number | null;
      name: string;
    };
    SocialLocationSearchResponseDto: {
      accountId: string;
      locations: components['schemas']["SocialLocationDto"][];
      platform: "instagram" | "facebook" | "threads";
      query: string;
    };
    SpotifyAdsCredentialsRequestDto: {
      accessToken: string;
      name?: string;
      profileId: string;
      redirect_url?: string;
      spotifyConnectionId: string;
      state?: string;
    };
    SpotifyAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      redirectUrl?: string;
      spotifyConnectionId: string;
    };
    SsoConnectionDto: {
      clientId: string | null;
      clientSecretConfigured: boolean;
      configured: boolean;
      domainVerificationRecord: components['schemas']["SsoDomainVerificationRecordDto"] | null;
      domainVerified: boolean;
      domainVerifiedAt: string | null;
      emailDomain: string | null;
      enabled: boolean;
      issuer: string | null;
      redirectUri: string | null;
    };
    SsoDeleteResponseDto: {
      deleted: boolean;
    };
    SsoDomainVerificationRecordDto: {
      name: string;
      type: "TXT";
      value: string;
    };
    SsoLoginExchangeDto: {
      browserBinding: string;
      code: string;
    };
    SsoLoginExchangeResponseDto: {
      redirectTo: string;
    };
    SsoLoginStartDto: {
      browserBindingDigest: string;
      email: string;
      redirectTo?: string;
    };
    SsoLoginStartResponseDto: {
      authorizationUrl: string;
    };
    StartTwoFactorEnrollmentDto: {
      password: string;
    };
    StatusDto: {
      checkedAt: string;
      platforms: components['schemas']["PlatformStatusDto"][];
      status: "operational" | "degraded" | "outage";
    };
    StoreOrderEditValidationResultDto: {
      accountId: string;
      dryRun: boolean;
      errors: components['schemas']["CommerceValidationIssueDto"][];
      normalizedPreview: Record<string, unknown> | null;
      orderId: string;
      platform: string;
      resourceType: "order_edit";
      valid: boolean;
      warnings: components['schemas']["CommerceValidationIssueDto"][];
    };
    StoreOrderRefundValidationResultDto: {
      accountId: string;
      currency: string | null;
      dryRun: boolean;
      errors: components['schemas']["CommerceValidationIssueDto"][];
      estimatedRefundAmount: number | null;
      normalizedPreview: Record<string, unknown> | null;
      orderId: string;
      platform: string;
      resourceType: "order_refund";
      valid: boolean;
      warnings: components['schemas']["CommerceValidationIssueDto"][];
    };
    StoreSettingsDto: {
      _id: string;
      forwardOrders: boolean;
      platform: "shopify" | "wordpress";
    };
    StoreSettingsResponseDto: {
      account: components['schemas']["StoreSettingsDto"];
    };
    StoredEventCampaignDto: {
      adGroupName: string | null;
      adName: string | null;
      id: string | null;
      name: string | null;
      via: "google_click" | "zernio_tag" | "matched" | "utm";
    };
    StoredEventClickIdsDto: {
      fbc: string | null;
      gclid: string | null;
    };
    StoredEventDeliverySummaryDto: {
      platform: string;
      status: "sent" | "retrying" | "failed" | "dropped";
    };
    StoredEventDto: {
      actionSource: string | null;
      ad: Record<string, unknown> | null;
      campaign: components['schemas']["StoredEventCampaignDto"] | null;
      clickIds: components['schemas']["StoredEventClickIdsDto"];
      counted: boolean;
      currency: string | null;
      destinationsSent: number;
      eventId: string;
      eventName: string;
      eventTime: string;
      hasEmail: boolean;
      hasExternalId: boolean;
      hasPhone: boolean;
      pairedEventId: string | null;
      profileId: string;
      receivedAt: string;
      source: "api" | "relay" | "hubspot" | "meta_leads" | "google_leads" | "linkedin_leads" | "tiktok_leads" | "shopify" | "woocommerce" | "stripe" | "paddle" | "whop" | "chargebee" | "web" | "salesforce" | "gohighlevel" | "postback" | "form_leads" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24";
      sourceUrl: string | null;
      utm: components['schemas']["EventUtmDto"];
      value: number | null;
      zrn: string | null;
    };
    StoredMetricTotalsDto: {
      clicks?: number;
      comments?: number;
      engagementRate?: number;
      impressions?: number;
      likes?: number;
      reach?: number;
      saves?: number;
      shares?: number;
      views?: number;
    };
    StripeSettingsDto: {
      _id: string;
      forwardSales: boolean;
      livemode: boolean;
      platform: "stripe";
      stripeAccountId: string;
    };
    StripeSettingsResponseDto: {
      account: components['schemas']["StripeSettingsDto"];
    };
    SubmitFeedbackDto: {
      actual?: string;
      agent?: components['schemas']["FeedbackAgentDto"];
      details?: string;
      endpoint?: string;
      expected?: string;
      requestId?: string;
      summary: string;
      type: "bug" | "missing_feature" | "docs" | "other";
    };
    SubmitPostForApprovalDto: {
      note?: string | null;
    };
    SubmitWhatsAppNumberKycDto: {
      address?: components['schemas']["WhatsAppKycAddressDto"];
      areaCode?: string;
      country: string;
      documents?: Array<components['schemas']["WhatsAppKycInlineDocumentDto"] | components['schemas']["WhatsAppKycUploadedDocumentDto"]>;
      endUserFirstName?: string;
      endUserLastName?: string;
      entityType?: "business" | "individual";
      profileId: string;
      quantity?: number;
      reuse?: boolean;
      reuseFrom?: string;
      reuseOptionId?: string;
      submissionId?: string;
      values?: Record<string, string>;
    };
    SubmitWhatsAppNumberKycResponseDto: {
      numbers: components['schemas']["WhatsAppNumberKycResultNumberDto"][];
      phoneNumber: components['schemas']["WhatsAppNumberKycPrimaryDto"];
      status: "kyc_submitted" | "kyc_reused" | "kyc_already_submitted";
    };
    SubredditExistsResponseDto: {
      exists: true;
      subreddit: components['schemas']["ValidatedSubredditDto"];
    };
    SubredditMissingResponseDto: {
      error: string;
      exists: false;
    };
    SuggestInboxReplyDto: {
      accountId?: string;
      instruction?: string;
      model?: string;
      provider?: "anthropic" | "openai" | "google" | "mistral" | "groq" | "openrouter";
      tone?: "friendly" | "professional" | "concise";
    };
    SuggestInboxReplyResponseDto: {
      draft: string;
      model: string;
      provider: "anthropic" | "openai" | "google" | "mistral" | "groq" | "openrouter";
      tone: "friendly" | "professional" | "concise";
    };
    SupportRunAcceptedDto: {
      pollAfterSeconds: number;
      runId: string;
      status: "queued";
      threadId: string;
    };
    SupportRunContextDto: {
      accountId?: string;
      postId?: string;
      profileId?: string;
      requestId?: string;
    };
    SupportRunDiagnosisDto: {
      category: string;
      cause: string | null;
      docsLinks: string[];
      fixSteps: string[];
      whoMustAct: string;
    };
    SupportRunDto: {
      answer: string | null;
      costUsd: number;
      createdAt: string;
      diagnosis: components['schemas']["SupportRunDiagnosisDto"] | null;
      finishedAt: string | null;
      maxCostUsd: number;
      pollAfterSeconds?: number;
      question: string | null;
      runId: string;
      startedAt: string | null;
      status: "queued" | "running" | "completed" | "needs_human" | "failed";
      stopReason: string | null;
      supportTicket: components['schemas']["SupportRunTicketDto"] | null;
      threadId: string;
      usage: components['schemas']["SupportRunUsageDto"];
    };
    SupportRunListDto: {
      nextCursor: string | null;
      runs: components['schemas']["SupportRunDto"][];
    };
    SupportRunTicketDto: {
      openedAt: string;
    };
    SupportRunUsageDto: {
      cacheReadTokens: number;
      cacheWriteTokens: number;
      inputTokens: number;
      outputTokens: number;
    };
    SurveyAnswerItemDto: {
      answer: string;
      currency: string | null;
      eventId: string;
      eventName: string;
      eventSource: string;
      eventTime: string;
      id: string;
      profileId: string;
      source: string;
      value: number | null;
    };
    SurveyAnswersResponseDto: {
      data: components['schemas']["SurveyAnswerItemDto"][];
      hasMore: boolean;
      nextCursor: string | null;
      summary: components['schemas']["SurveyAnswersSummaryDto"];
    };
    SurveyAnswersSummaryDto: {
      bySource: components['schemas']["SurveySourceSummaryDto"][];
      totalAnswers: number;
    };
    SurveySourceSummaryDto: {
      count: number;
      share: number;
      source: string;
      totalValue: number;
    };
    SyncExternalPostItemDto: {
      accountId: string;
      content?: string | null;
      deleted?: boolean;
      mediaItems?: components['schemas']["ExternalPostMediaItemDto"][];
      platformPostId: string;
      publishedAt?: string;
    };
    SyncExternalPostResultDto: {
      error?: components['schemas']["BulkPostErrorDto"];
      externalPost?: components['schemas']["ExternalPostDto"];
      index: number;
      result?: "created" | "updated" | "unchanged" | "deleted";
      status: number;
    };
    SyncExternalPostsBodyDto: {
      posts: components['schemas']["SyncExternalPostItemDto"][];
    };
    SyncExternalPostsResponseDto: {
      created: number;
      deleted: number;
      failed: number;
      results: components['schemas']["SyncExternalPostResultDto"][];
      total: number;
      unchanged: number;
      updated: number;
    };
    SyncedAdSetBudgetDto: {
      amount: number;
      type: "daily" | "lifetime";
    };
    SyncedAdSetDto: {
      accountId: string;
      adSetName: string | null;
      bidAmount: number | null;
      bidStrategy: string | null;
      budget: components['schemas']["SyncedAdSetBudgetDto"] | null;
      currency: string;
      optimizationGoal: string | null;
      platform: string;
      platformAdAccountId: string;
      platformAdSetId: string;
      platformAdSetStatus: string | null;
      platformCampaignId: string | null;
      profileId: string;
      promotedObject: Record<string, unknown> | null;
      schedule: components['schemas']["SyncedAdSetScheduleDto"] | null;
      status: string | null;
      targeting?: Record<string, unknown> | null;
    };
    SyncedAdSetListDto: {
      adSets: components['schemas']["SyncedAdSetDto"][];
      pagination: components['schemas']["PaginationDto"];
    };
    SyncedAdSetScheduleDto: {
      endDate?: string;
      startDate?: string;
    };
    TaboolaAdsCredentialsRequestDto: {
      name?: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
      taboolaAccountId: string;
    };
    TaboolaAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      redirectUrl?: string;
      taboolaAccountId: string;
    };
    TagManagerContainerDto: {
      accountName: string;
      name: string;
      path: string;
      publicId: string;
    };
    TagNewAdsDto: {
      enabled: boolean;
    };
    TakeOverAutomationResponseDto: {
      automation: components['schemas']["TakenOverResourceDto"];
    };
    TakeOverWorkflowResponseDto: {
      success: boolean;
      workflow: components['schemas']["TakenOverResourceDto"];
    };
    TakenOverResourceDto: {
      id: string;
      userId: string;
    };
    TeamCallLimitsDto: {
      concurrentCalls?: components['schemas']["ProfileCallLimitDto"];
      dailyCallSpendUsd?: components['schemas']["ProfileCallLimitDto"];
      dailyForwardSpendUsd?: components['schemas']["ProfileCallLimitDto"];
      forwardedMinutesPerHour?: components['schemas']["ProfileCallLimitDto"];
    };
    TeamJoinRequestDto: {
      assignedProfileIds: string[] | null;
      assignedRole: "admin" | "member" | "read_only" | "billing_admin" | null;
      createdAt: string;
      decidedAt: string | null;
      decidedByUserId: string | null;
      id: string;
      note: string | null;
      requesterEmail: string;
      requesterName: string | null;
      requesterUserId: string | null;
      status: "pending" | "approved" | "declined";
      updatedAt: string;
    };
    TeamJoinRequestListDto: {
      data: components['schemas']["TeamJoinRequestDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    TeamMemberDto: {
      email: string;
      joinedAt: string | null;
      lastLoginAt: string | null;
      name: string | null;
      role: "owner" | "admin" | "billing_admin" | "member" | "read_only";
      userId: string;
    };
    TeamMemberListDto: {
      data: components['schemas']["TeamMemberDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    TeamWebhookDeliveryDto: {
      attempt: number;
      createdAt: string;
      durationMs: number | null;
      event: string | null;
      eventId: string;
      id: string;
      nextRetryAt: string | null;
      responseBody: string | null;
      status: "pending" | "success" | "failed";
      statusCode: number | null;
      url: string;
      webhookId: string;
      webhookName: string;
    };
    TeamWebhookDeliveryListDto: {
      data: components['schemas']["TeamWebhookDeliveryDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    TelegramCommandDto: {
      command: string;
      description: string;
    };
    TelegramCommandListDto: {
      data: components['schemas']["TelegramCommandDto"][];
    };
    TelegramConnectAccountDto: {
      _id: string;
      chatType: "channel" | "group" | "supergroup" | "private";
      displayName: string;
      isActive: boolean;
      platform: "telegram";
      username: string;
    };
    TelegramConnectDirectRequestDto: {
      chatId: string;
      profileId: string;
    };
    TelegramConnectDirectResponseDto: {
      account: components['schemas']["TelegramConnectAccountDto"];
      message: string;
    };
    TelegramInboxAcknowledgementDto: {
      success: true;
    };
    TelegramInboxInlineKeyboardButtonDto: {
      callbackData?: string;
      text: string;
      url?: string;
    };
    TelegramInboxMessageEditDataDto: {
      messageId: number;
    };
    TelegramInboxMessageEditRequestDto: {
      accountId: string;
      replyMarkup?: components['schemas']["TelegramInboxReplyMarkupDto"];
      text?: string;
    };
    TelegramInboxMessageEditResponseDto: {
      data: components['schemas']["TelegramInboxMessageEditDataDto"];
      success: true;
    };
    TelegramInboxReactionRequestDto: {
      accountId: string;
      emoji: string;
    };
    TelegramInboxReplyMarkupDto: {
      keyboard: components['schemas']["TelegramInboxInlineKeyboardButtonDto"][][];
      type: "inline_keyboard";
    };
    TelegramInboxTypingRequestDto: {
      accountId: string;
    };
    TelegramInboxTypingResponseDto: {
      success: boolean;
    };
    TelephonyUsagePeriodDto: {
      from: string;
      to: string;
    };
    TestLeadDeletedDto: {
      deleted: string[];
      status: string;
    };
    ThreadControlDto: {
      owner: "app" | "other";
      ownerAppId?: string;
    };
    ThreadControlResponseDto: {
      control: components['schemas']["ThreadControlDto"];
      success: boolean;
    };
    ThreadsInboxCommentVisibilityRequestDto: {
      accountId: string;
    };
    ThreadsInboxCommentVisibilityResponseDto: {
      commentId: string;
      hidden: boolean;
      platform: "threads";
      status: "success";
    };
    ThreadsPendingReplyDecisionDto: {
      decision: "approve" | "ignore";
    };
    ThreadsPendingReplyDecisionResultDto: {
      replyId: string;
      status: "approved" | "ignored";
    };
    ThreadsPendingReplyDto: {
      approvalStatus: "pending" | "ignored";
      hasReplies: boolean;
      hideStatus: "NOT_HUSHED" | "UNHUSHED" | "HIDDEN" | "COVERED" | "BLOCKED" | "RESTRICTED" | null;
      id: string;
      mediaType: "TEXT_POST" | "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | "AUDIO";
      ownedByMe: boolean | null;
      permalink: string | null;
      repliedToId: string;
      replyAudience: "EVERYONE" | "ACCOUNTS_YOU_FOLLOW" | "MENTIONED_ONLY" | "PARENT_POST_AUTHOR_ONLY" | "FOLLOWERS_ONLY" | null;
      rootPostId: string;
      text: string | null;
      timestamp: string;
      username: string | null;
    };
    ThreadsPendingReplyPageDto: {
      hasMore: boolean;
      nextCursor: string | null;
      replies: components['schemas']["ThreadsPendingReplyDto"][];
    };
    ThreadsReplyDto: {
      hasReplies: boolean;
      hideStatus: "NOT_HUSHED" | "UNHUSHED" | "HIDDEN" | "COVERED" | "BLOCKED" | "RESTRICTED" | null;
      id: string;
      mediaType: "TEXT_POST" | "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM" | "AUDIO";
      ownedByMe: boolean | null;
      permalink: string | null;
      repliedToId: string;
      replyAudience: "EVERYONE" | "ACCOUNTS_YOU_FOLLOW" | "MENTIONED_ONLY" | "PARENT_POST_AUTHOR_ONLY" | "FOLLOWERS_ONLY" | null;
      rootPostId: string;
      text: string | null;
      timestamp: string;
      username: string | null;
    };
    ThreadsReplyPageDto: {
      hasMore: boolean;
      nextCursor: string | null;
      replies: components['schemas']["ThreadsReplyDto"][];
    };
    ThreadsReplyVisibilityDto: {
      hidden: boolean;
      replyId: string;
    };
    TikTokAccountInsightUnavailableMetricDto: {
      message: string;
      metric: "follower_count" | "following_count" | "likes_count" | "video_count" | "followers_gained" | "followers_lost";
      reason: "no_data";
    };
    TikTokAccountInsightsDateRangeDto: {
      since: string;
      until: string;
    };
    TikTokAccountInsightsResponseDto: {
      accountId: string;
      breakdown?: string;
      dataDelay: "TikTok public account counters are current values. Historical series and follower gains/losses require locally retained daily snapshots.";
      dateRange: components['schemas']["TikTokAccountInsightsDateRangeDto"];
      metricType: "time_series" | "total_value";
      metrics: Record<string, {
        breakdowns?: {
          dimension?: string;
          value?: number;
        }[];
        currency?: string | null;
        total: number;
        unit?: "micro_amount" | "unspecified";
        values?: {
          date: string;
          value: number;
        }[];
      }>;
      platform: "tiktok";
      success: true;
      unavailableMetrics?: components['schemas']["TikTokAccountInsightUnavailableMetricDto"][];
    };
    TikTokAccountInsightsScopeMissingDto: {
      code: "tiktok_account_insights_scope_missing";
      error: string;
      scopeStatus: components['schemas']["TikTokAccountInsightsScopeStatusDto"];
      success: false;
    };
    TikTokAccountInsightsScopeStatusDto: {
      hasStatsScope: false;
      requiresReauthorization: true;
    };
    TikTokAdIdentityDto: {
      displayName: string | null;
      identityAuthorizedBcId: string | null;
      identityId: string;
      identityType: string;
      profileImage: string | null;
      username: string | null;
    };
    TikTokAdIdentityListDto: {
      adAccountId: string;
      identities: components['schemas']["TikTokAdIdentityDto"][];
    };
    TikTokAdPixelDto: {
      eventDetails: components['schemas']["TikTokAdPixelEventDto"][];
      events: string[];
      name: string;
      pixelCode: string;
      pixelId: string;
    };
    TikTokAdPixelEventDto: {
      custom: boolean;
      name: string;
      optimizationEvent: string | null;
    };
    TikTokAdPixelListDto: {
      advertiserId: string;
      pixels: components['schemas']["TikTokAdPixelDto"][];
    };
    TikTokAdsBrandIdentityResponseDto: {
      displayName: string;
      identityId: string;
      success: true;
    };
    TikTokBusinessCenterDto: {
      advertiserCount: number | null;
      bcId: string;
      name: string;
    };
    TikTokBusinessCenterPagingDto: {
      hasMore: boolean;
      page: number;
      pageSize: number;
      total: number;
      totalPages: number;
    };
    TikTokBusinessCentersResponseDto: {
      businessCenters: components['schemas']["TikTokBusinessCenterDto"][];
      paging: components['schemas']["TikTokBusinessCenterPagingDto"];
    };
    TikTokBusinessConnectResponseDto: {
      authUrl: string;
      state: string;
    };
    TikTokCommercialContentTypeDto: {
      label: string;
      requires: string[];
      value: "none" | "brand_organic" | "brand_content";
    };
    TikTokCommercialMusicResponseDto: {
      tracks: components['schemas']["TikTokMusicTrackDto"][];
    };
    TikTokCreatorInfoDto: {
      commentDisabled: boolean;
      commercialContentTypes: components['schemas']["TikTokCommercialContentTypeDto"][];
      creator: components['schemas']["TikTokCreatorSummaryDto"];
      duetDisabled: boolean;
      maxVideoPostDurationSec: number;
      postingLimits: components['schemas']["TikTokCreatorPostingLimitsDto"];
      privacyLevelOptions: Array<"PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY">;
      privacyLevels: components['schemas']["TikTokCreatorPrivacyLevelDto"][];
      stitchDisabled: boolean;
    };
    TikTokCreatorInteractionSettingsDto: {
      comment: boolean;
      duet?: boolean;
      stitch?: boolean;
    };
    TikTokCreatorPostingLimitsDto: {
      interactionSettings: components['schemas']["TikTokCreatorInteractionSettingsDto"];
      maxVideoDurationSec?: number;
    };
    TikTokCreatorPrivacyLevelDto: {
      label: string;
      value: "PUBLIC_TO_EVERYONE" | "MUTUAL_FOLLOW_FRIENDS" | "FOLLOWER_OF_CREATOR" | "SELF_ONLY";
    };
    TikTokCreatorSummaryDto: {
      avatarUrl?: string;
      canPostMore: true;
      isVerified?: boolean;
      nickname: string;
    };
    TikTokDemographicsResponseDto: {
      accountId: string;
      demographics: Record<string, {
        dimension: string;
        value: number;
      }[]>;
      metric: "follower_demographics";
      note: string;
      platform: "tiktok";
      success: true;
    };
    TikTokInsightsScopeMissingDto: {
      code: "tiktok_insights_scope_missing";
      error: string;
      scopeStatus: components['schemas']["TikTokInsightsScopeStatusDto"];
      success: false;
    };
    TikTokInsightsScopeStatusDto: {
      hasInsightsScope: boolean;
      requiresReauthorization: boolean;
    };
    TikTokLocationTagDto: {
      address?: string;
      id: string;
      name: string;
    };
    TikTokLocationsResponseDto: {
      locations: components['schemas']["TikTokLocationTagDto"][];
    };
    TikTokMusicClipDto: {
      durationSec: number;
      id: string;
      previewUrl?: string;
    };
    TikTokMusicTrackDto: {
      artist?: string;
      clip?: components['schemas']["TikTokMusicClipDto"];
      commercialMusicId: string;
      durationSec: number;
      genres: string[];
      id?: string;
      name: string;
      previewUrl?: string;
      rank: number;
      thumbnailUrl?: string;
    };
    TikTokPublicVideoDto: {
      commentCount: number;
      coverImageUrl: string | null;
      createTime: number | null;
      id: string;
      likeCount: number;
      shareCount: number;
      shareUrl: string | null;
      title: string;
      viewCount: number;
    };
    TikTokUserProfileMissingScopeStatusDto: {
      hasBasicScope: false;
      hasProfileScope: false;
      hasStatsScope: false;
      requiresReauthorization: true;
    };
    TikTokUserProfileResponseDto: {
      accountId: string;
      avatarUrl: string | null;
      bioDescription: string | null;
      displayName: string | null;
      isVerified: boolean | null;
      openId: string;
      platform: "tiktok";
      profileDeepLink: string | null;
      scopeStatus: components['schemas']["TikTokUserProfileScopeStatusDto"];
      success: true;
      username: string | null;
    };
    TikTokUserProfileScopeMissingDto: {
      code: "tiktok_user_profile_scope_missing";
      error: string;
      scopeStatus: components['schemas']["TikTokUserProfileMissingScopeStatusDto"];
      success: false;
    };
    TikTokUserProfileScopeStatusDto: {
      hasBasicScope: boolean;
      hasProfileScope: boolean;
      hasStatsScope: boolean;
      requiresReauthorization: boolean;
    };
    TikTokVideoListMissingScopeStatusDto: {
      hasVideoListScope: false;
      requiresReauthorization: true;
    };
    TikTokVideoListResponseDto: {
      accountId: string;
      cursorStalled: boolean;
      hasMore: boolean;
      nextCursor: number | null;
      platform: "tiktok";
      scopeStatus: components['schemas']["TikTokVideoListScopeStatusDto"];
      success: true;
      videos: components['schemas']["TikTokPublicVideoDto"][];
    };
    TikTokVideoListScopeMissingDto: {
      code: "tiktok_video_list_scope_missing";
      error: string;
      scopeStatus: components['schemas']["TikTokVideoListMissingScopeStatusDto"];
      success: false;
    };
    TikTokVideoListScopeStatusDto: {
      hasVideoListScope: true;
      requiresReauthorization: false;
    };
    TrackingAdAccountDestinationDto: {
      id: string;
      name: string;
      status?: "active" | "inactive";
      type?: string;
    };
    TrackingAdAccountDto: {
      accountId: string;
      adAccountId: string | null;
      canCreate: boolean;
      destinations: components['schemas']["TrackingAdAccountDestinationDto"][];
      error?: string;
      name: string | null;
      picked: boolean;
      platform: "metaads" | "klaviyo" | "mailchimp" | "attentive" | "impact" | "awin" | "taboolaads" | "outbrainads" | "tradedeskads" | "linkedinads" | "campaignmanager360" | "amazonads" | "redditads" | "snapchatads" | "microsoftads" | "customendpoint" | "spotifyads" | "quoraads" | "nextdoorads" | "criteoads" | "adrollads" | "applovinads" | "pinterestads" | "googleads" | "tiktokads" | "xads" | "openaiads";
      rules: components['schemas']["TrackingAdAccountRuleDto"][];
    };
    TrackingAdAccountRuleDto: {
      destinationId: string;
      eventNames: string[] | null;
      eventValues: Record<string, {
        amount?: number;
        currency?: string;
        mode: "original" | "fixed" | "percent";
      }> | null;
      id: string;
      siteIds: string[] | null;
      sources: Array<"api" | "relay" | "hubspot" | "meta_leads" | "google_leads" | "linkedin_leads" | "tiktok_leads" | "shopify" | "woocommerce" | "stripe" | "paddle" | "whop" | "chargebee" | "web" | "salesforce" | "gohighlevel" | "postback" | "form_leads" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24"> | null;
    };
    TrackingAdAccountsResponseDto: {
      adAccounts: components['schemas']["TrackingAdAccountDto"][];
    };
    TrackingAgenticOrderClickIdsDto: {
      epik?: string;
      fbclid?: string;
      gclid?: string;
      liFatId?: string;
      msclkid?: string;
      rdtCid?: string;
      sccid?: string;
      ttclid?: string;
      twclid?: string;
    };
    TrackingAgenticOrderCustomerDto: {
      country?: string;
      email?: string;
      externalId?: string;
      firstName?: string;
      ip?: string;
      lastName?: string;
      phone?: string;
      userAgent?: string;
    };
    TrackingAgenticOrderItemDto: {
      id: string;
      name?: string;
      price: number;
      quantity: number;
    };
    TrackingCampaignDto: {
      campaignId?: string;
      platform?: string;
      utmCampaign?: string;
    };
    TrackingDestinationDto: {
      url: string;
      weight: number;
    };
    TrackingDnsLastCheckDto: {
      checkedAt: string;
      cnameFound: string | null;
      cnameMatches: boolean;
      error: string | null;
      hostname: string;
      status: "pending" | "verified" | "failed";
      txtFound: string | null;
      txtMatches: boolean;
      verified: boolean;
    };
    TrackingDnsRecordDto: {
      name: string;
      ttl: number;
      type: "CNAME" | "TXT";
      value: string;
    };
    TrackingLatestDto: {
      comments: number;
      likes: number;
      saves: number;
      shares: number;
      syncedAt: string | null;
      views: number;
    };
    TrackingLinkDestinationStatsDto: {
      clicks: number;
      url: string;
      weight: number;
    };
    TrackingLinkDto: {
      campaign: components['schemas']["TrackingCampaignDto"] | null;
      code: string;
      createdAt: string;
      destinations: components['schemas']["TrackingDestinationDto"][];
      id: string;
      name: string;
      postbackUrl: string;
      profileId: string;
      siteId: string;
      status: "active" | "paused";
      updatedAt: string;
      url: string;
    };
    TrackingLinkResponseDto: {
      link: components['schemas']["TrackingLinkDto"];
    };
    TrackingLinkRevenueDto: {
      amount: number;
      conversions: number;
      currency: string;
    };
    TrackingLinkStatsResponseDto: {
      clicks: number;
      conversionRate: number | null;
      conversions: number;
      destinations: components['schemas']["TrackingLinkDestinationStatsDto"][];
      formerDestinationClicks: number;
      fromDate: string;
      revenue: components['schemas']["TrackingLinkRevenueDto"][];
      toDate: string;
    };
    TrackingPaginationDto: {
      nextCursor: string | null;
    };
    TrackingSiteAdClicksDto: {
      landings: number;
      platform: string;
    };
    TrackingSiteAdClicksResponseDto: {
      adClicks: components['schemas']["TrackingSiteAdClicksDto"][];
    };
    TrackingSiteCheckDto: {
      checkedAt: string;
      detail: string | null;
      key: string;
      status: "pending" | "passed" | "failed";
    };
    TrackingSiteDnsSetupResponseDto: {
      checkedAt: string | null;
      hostname: string;
      lastCheck: components['schemas']["TrackingDnsLastCheckDto"] | null;
      records: components['schemas']["TrackingDnsRecordDto"][];
      siteId: string;
      target: string;
      verified: boolean;
    };
    TrackingSiteDto: {
      checks: components['schemas']["TrackingSiteCheckDto"][];
      consentMode: "eu_opt_in" | "opt_in" | "opt_out";
      createdAt: string;
      domains: string[];
      id: string;
      install: components['schemas']["TrackingSiteInstallDto"];
      name: string;
      profileId: string;
      proxy: components['schemas']["TrackingSiteProxyDto"] | null;
      setup: components['schemas']["TrackingSiteSetupDto"];
      siteKey: string;
      status: "active";
      storeOrders: boolean;
      tagCheck: components['schemas']["TrackingSiteTagCheckDto"] | null;
      updatedAt: string;
    };
    TrackingSiteHitDto: {
      adStorage: boolean;
      bot: boolean;
      eventName: string;
      id: string;
      pagePath: string;
      pixels: string[];
      receivedAt: string;
      unmapped: boolean;
    };
    TrackingSiteHostnameCheckResponseDto: {
      checkedAt: string;
      cnameFound: string | null;
      cnameMatches: boolean;
      error: string | null;
      hostname: string;
      siteId: string;
      txtFound: string | null;
      txtMatches: boolean;
      verified: boolean;
    };
    TrackingSiteInstallDto: {
      method: "snippet" | "googletagmanager";
      snippet: string;
      storeAccountId: string | null;
      tagManagerContainer: string | null;
    };
    TrackingSiteInstallEmailResponseDto: {
      sent: boolean;
    };
    TrackingSiteProxyDto: {
      checkedAt: string | null;
      detail: string | null;
      path: string;
      status: "pending" | "verified" | "failed";
    };
    TrackingSiteRecentHitsResponseDto: {
      hits: components['schemas']["TrackingSiteHitDto"][];
    };
    TrackingSiteResponseDto: {
      site: components['schemas']["TrackingSiteDto"];
    };
    TrackingSiteSeenEventDto: {
      hits: number;
      lastSeenAt: string;
      name: string;
    };
    TrackingSiteSeenEventsResponseDto: {
      events: components['schemas']["TrackingSiteSeenEventDto"][];
    };
    TrackingSiteSetupDto: {
      status: "pending" | "ready";
    };
    TrackingSiteTagCheckDto: {
      checkedAt: string;
      result: "tag" | "tag-manager" | "missing" | "unreachable";
    };
    TrackingSiteTagCheckFailureDto: {
      reason: "status" | "timeout" | "off-site-redirect" | "unreachable";
      redirectHost: string | null;
      status: number | null;
    };
    TrackingSiteTagCheckResponseDto: {
      failure: components['schemas']["TrackingSiteTagCheckFailureDto"] | null;
      form: "script" | null;
      platform: string | null;
      result: "tag" | "tag-manager" | "missing" | "unreachable";
      tagManagerIds: string[];
      url: string;
    };
    TrackingTagCheckDto: {
      actionUrl?: string;
      description?: string;
      key: string;
      result: string;
      title: string;
    };
    TrackingTagDiagnosticsResponseDto: {
      checks: components['schemas']["TrackingTagCheckDto"][];
      platform: string;
    };
    TrackingTagDto: {
      code: string | null;
      creationTime: number | null;
      id: string;
      installed: boolean;
      isUnavailable: boolean;
      kind: "pixel" | "tag";
      lastFiredTime: number | null;
      name: string;
      ownerAdAccountId: string | null;
      ownerBusinessId: string | null;
      platform: "metaads" | "pinterestads" | "tiktokads" | "xads";
      status: "active" | "inactive";
    };
    TrackingTagEventChangedDto: {
      defaultValue?: number;
      id: string;
      name: string;
      siteEvent?: "page_view" | "view_content" | "add_to_cart" | "search" | "initiate_checkout" | "add_payment_info" | "purchase";
      status?: "active" | "archived";
      type?: string;
      urlContains?: string;
    };
    TrackingTagEventCreatedDto: {
      event: components['schemas']["TrackingTagEventDto"];
      platform: "metaads";
    };
    TrackingTagEventDeletedDto: {
      eventId: string;
      platform: "metaads";
      state: "archived";
    };
    TrackingTagEventDto: {
      id: string;
      name: string;
      siteEvent?: "page_view" | "view_content" | "add_to_cart" | "search" | "initiate_checkout" | "add_payment_info" | "purchase";
      status?: "active" | "archived";
      type?: string;
      urlContains?: string;
    };
    TrackingTagEventListDto: {
      events: components['schemas']["TrackingTagEventDto"][];
      platform: "metaads";
    };
    TrackingTagEventRequestDto: {
      adAccountId?: string;
      name: string;
      siteEvent?: "page_view" | "view_content" | "add_to_cart" | "search" | "initiate_checkout" | "add_payment_info" | "purchase";
      type?: string;
      urlContains?: string;
    };
    TrackingTagEventUpdateRequestDto: {
      adAccountId?: string;
      defaultValue?: number;
      name?: string;
    };
    TrackingTagEventUpdatedDto: {
      event: components['schemas']["TrackingTagEventChangedDto"];
      platform: "metaads";
    };
    TrackingTagPartnerDto: {
      id: string;
      name?: string;
    };
    TrackingTagPartnersResponseDto: {
      partners: components['schemas']["TrackingTagPartnerDto"][];
      platform: string;
    };
    TrackingTagResponseDto: {
      platform: "metaads" | "pinterestads" | "tiktokads" | "xads";
      tag: components['schemas']["TrackingTagDto"];
    };
    TrackingTagSharedAccountDto: {
      businessId: string | null;
      id: string;
      name: string | null;
    };
    TrackingTagStatsDto: {
      aggregation: "event" | "host" | "url" | "url_by_rule" | "pixel_fire" | "device_type" | "device_os" | "browser_type" | "had_pii" | "custom_data_field" | "match_keys" | "event_source" | "event_detection_method" | "event_processing_results" | "event_total_counts" | "event_value_count";
      endTime: number | null;
      rows: Record<string, unknown>[];
      startTime: number | null;
    };
    TrackingTagStatsResponseDto: {
      platform: "metaads" | "pinterestads" | "tiktokads" | "xads";
      stats: components['schemas']["TrackingTagStatsDto"];
    };
    TrackingTagUserDto: {
      id: string;
      name?: string;
      tasks: string[];
    };
    TrackingTagUsersResponseDto: {
      platform: string;
      users: components['schemas']["TrackingTagUserDto"][];
    };
    TrackingTagsPagingDto: {
      after: string | null;
    };
    TrackingWindowDto: {
      accountId: string;
      completionReason: "final_read" | "unreachable" | "post_deleted" | "cancelled" | null;
      endsAt: string;
      finalReadAt: string | null;
      id: string;
      latest: components['schemas']["TrackingLatestDto"] | null;
      platform: string;
      platformPostId: string;
      postId: string;
      requestedBy: string;
      startsAt: string;
      status: "open" | "completing" | "completed" | "cancelled";
    };
    TrackingWindowListDto: {
      windows: components['schemas']["TrackingWindowDto"][];
    };
    TrackingWindowResponseDto: {
      window: components['schemas']["TrackingWindowDto"];
    };
    TradeDeskAdsCredentialsRequestDto: {
      advertiserId: string;
      name?: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
      trackerId: string;
    };
    TradeDeskAdsCredentialsResponseDto: {
      accountId: string;
      accountName: string;
      advertiserId: string;
      redirectUrl?: string;
      trackerId: string;
    };
    TradeDeskAdsPartnerRequestDto: {
      adAccountIds?: string[];
      apiToken: string;
      name?: string;
      partnerId: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    TradeDeskAdsPartnerResponseDto: {
      accountId: string;
      accountName: string;
      advertisers: components['schemas']["TradeDeskAdvertiserDto"][];
      partnerId: string;
      redirectUrl?: string;
    };
    TradeDeskAdvertiserDto: {
      id: string;
      name: string;
    };
    TransferVoiceCallDto: {
      to: string;
    };
    TransferVoiceCallResponseDto: {
      call: components['schemas']["VoiceCallDto"];
      transferredTo: string;
    };
    TrashedFileDto: {
      id: string;
      trashed: boolean;
    };
    TrashedFileResponseDto: {
      data: components['schemas']["TrashedFileDto"];
    };
    TriggerApiCallWorkflowDto: {
      contactId?: string;
      conversationId?: string;
      to?: string;
    };
    TriggerWorkflowDto: {
      conversationId?: string;
      text?: string;
      to?: string;
    };
    TwitterBookmarkDto: {
      bookmarked: true;
      platform: "twitter";
      status: "success";
      tweetId: string;
    };
    TwitterBookmarkInputDto: {
      accountId: string;
      tweetId: string;
    };
    TwitterFollowDto: {
      following: boolean;
      pending_follow: boolean;
      platform: "twitter";
      status: "success";
      targetUserId: string;
    };
    TwitterFollowInputDto: {
      accountId: string;
      targetUserId: string;
    };
    TwitterPostEditHistoryDto: {
      content: string;
      createdAt: string;
      editNumber: number;
      platformPostId: string;
      platformPostUrl: string | null;
      previousContent: string | null;
      previousPlatformPostId: string;
    };
    TwitterReadAuthorDto: {
      avatar: string;
      displayName: string;
      id: string;
      username: string;
      verifiedType: string;
    };
    TwitterReadTweetDto: {
      author: components['schemas']["TwitterReadAuthorDto"];
      conversationId: string;
      created: string;
      id: string;
      inReplyToTweetId: string | null;
      lang: string;
      likeCount: number;
      platform: "twitter";
      quoteCount: number;
      replyCount: number;
      retweetCount: number;
      text: string;
    };
    TwitterRemoveBookmarkDto: {
      bookmarked: false;
      platform: "twitter";
      status: "success";
      tweetId: string;
    };
    TwitterRetweetDto: {
      platform: "twitter";
      retweeted: true;
      status: "success";
      tweetId: string;
    };
    TwitterRetweetInputDto: {
      accountId: string;
      tweetId: string;
    };
    TwitterSearchMetaDto: {
      newestId: string | null;
      oldestId: string | null;
      platform: "twitter";
      resultCount: number;
    };
    TwitterSearchPaginationDto: {
      cursor: string | null;
      hasMore: boolean;
    };
    TwitterSearchResponseDto: {
      meta: components['schemas']["TwitterSearchMetaDto"];
      pagination: components['schemas']["TwitterSearchPaginationDto"];
      status: "success";
      tweets: components['schemas']["TwitterReadTweetDto"][];
    };
    TwitterTweetResponseDto: {
      status: "success";
      tweet: components['schemas']["TwitterReadTweetDto"];
    };
    TwitterUndoRetweetDto: {
      platform: "twitter";
      retweeted: false;
      status: "success";
      tweetId: string;
    };
    TwitterUnfollowDto: {
      following: false;
      platform: "twitter";
      status: "success";
      targetUserId: string;
    };
    TwoFactorEnrollmentDto: {
      expiresAt: string;
      otpauthUri: string;
      secret: string;
    };
    TwoFactorStatusDto: {
      enabled: boolean;
      enabledAt: string | null;
      passwordSet: boolean;
      recoveryCodesRemaining: number;
    };
    UnavailableInsightMetricDto: {
      message: string;
      metric: string;
      reason: string;
    };
    UnenrollContactResponseDto: {
      enrollment: components['schemas']["SequenceEnrollmentDto"];
      message: string;
      success: true;
    };
    UnparkAccountsRequestDto: {
      accountIds: string[];
    };
    UnparkAccountsResponseDto: {
      skipped: components['schemas']["AccountParkSkippedDto"][];
      unparked: string[];
    };
    UnpublishPostDto: {
      platform: "threads" | "facebook" | "twitter" | "linkedin" | "youtube" | "pinterest" | "reddit" | "bluesky" | "googlebusiness" | "telegram";
    };
    UnpublishPostResponseDto: {
      mediaIds: string[];
      mediaItems: components['schemas']["PostMediaItemDto"][];
      message?: string;
      post: components['schemas']["PostDetailDto"];
      success: boolean;
      targets: components['schemas']["CreatedPostTargetDto"][];
      warnings?: string[];
    };
    UnscheduleBlogArticlesRequestDto: {
      accountId?: string;
    };
    UnscheduleBlogArticlesResponseDto: {
      articleIds: string[];
      blogId: string;
      unscheduledCount: number;
    };
    UpdateAccountDto: {
      displayName?: string;
      username?: string;
      xCapabilities?: components['schemas']["UpdateAccountXCapabilitiesDto"];
    };
    UpdateAccountGroupDto: {
      accountIds?: string[];
      name?: string;
    };
    UpdateAccountResultDto: {
      displayName: string | null;
      message: string;
      username: string;
      xCapabilities?: components['schemas']["AccountXCapabilitiesDto"];
    };
    UpdateAccountXCapabilitiesDto: {
      analytics?: boolean;
      inbox?: boolean;
    };
    UpdateAdAccountDsaDefaultsDto: {
      accountId: string;
      adAccountId: string;
      defaultDsaBeneficiary: string;
      defaultDsaPayor?: string;
      platform?: string;
    };
    UpdateAdAudienceDto: {
      accountId: string;
      description?: string;
      name?: string;
      platform?: string;
    };
    UpdateAdBudgetDto: {
      amount: number;
      type: "daily" | "lifetime";
    };
    UpdateAdCampaignDto: {
      name: string;
      platform: "facebook" | "instagram";
    };
    UpdateAdCampaignResponseDto: {
      campaignId: string;
      name: string;
      updated: number;
    };
    UpdateAdCampaignStatusDto: {
      platform: string;
      status: "active" | "paused";
    };
    UpdateAdCampaignStatusResponseDto: {
      message?: string;
      skipped: number;
      skippedReasons: string[];
      updated: number;
    };
    UpdateAdConversionDestinationRequestDto: {
      accountId: string;
      adAccountId: string;
      attributionType?: "LAST_TOUCH_BY_CAMPAIGN" | "LAST_TOUCH_BY_CONVERSION";
      enabled?: boolean;
      name?: string;
      postClickAttributionWindowSize?: 1 | 7 | 30 | 90 | 365;
      value?: components['schemas']["ConversionDestinationValueDto"];
      valueType?: "DYNAMIC" | "FIXED" | "NO_VALUE";
      viewThroughAttributionWindowSize?: 1 | 7 | 30 | 90 | 365;
    };
    UpdateAdCreativeDto: {
      accountId: string;
      name: string;
      platform?: string;
    };
    UpdateAdCreativeResponseDto: {
      creativeId: string;
      message: string;
      name: string;
    };
    UpdateAdDto: {
      budget?: components['schemas']["UpdateAdBudgetDto"];
      creative?: components['schemas']["UpdateAdReplacementCreativeDto"];
      name?: string;
      platform?: string;
      status?: "active" | "paused";
      targeting?: components['schemas']["UpdateAdTargetingDto"];
    };
    UpdateAdInterestDto: {
      id: string;
      name: string;
    };
    UpdateAdReplacementCreativeDto: {
      body: string;
      callToAction: "LEARN_MORE" | "SHOP_NOW" | "SIGN_UP" | "BOOK_TRAVEL" | "CONTACT_US" | "DOWNLOAD" | "GET_OFFER" | "GET_QUOTE" | "SUBSCRIBE" | "WATCH_MORE" | "ADD_TO_CART" | "APPLY_NOW" | "BOOK_NOW" | "BUY_TICKETS" | "DONATE" | "DONATE_NOW" | "GET_DIRECTIONS" | "GET_SHOWTIMES" | "LISTEN_NOW" | "ORDER_NOW" | "PLAY_GAME" | "REQUEST_TIME" | "SEE_MENU" | "START_ORDER" | "INSTALL_MOBILE_APP" | "USE_APP" | "REGISTER" | "JOIN" | "ATTEND" | "REQUEST_DEMO" | "VIEW_QUOTE" | "APPLY" | "SEE_MORE" | "BUY_NOW";
      headline: string;
      imageUrl: string;
      linkUrl: string;
    };
    UpdateAdResponseDto: {
      ad: components['schemas']["AdDto"];
      message: string;
    };
    UpdateAdRuleRequestDto: {
      actions?: Record<string, unknown>[];
      campaignIds?: string[] | null;
      conditions?: Record<string, unknown>;
      cooldownMinutes?: number;
      enabled?: boolean;
      filters?: Record<string, unknown>[];
      level?: "campaign" | "adset" | "ad";
      lifecycle?: Record<string, unknown> | null;
      name?: string;
      schedule?: components['schemas']["AdRuleScheduleDto"];
    };
    UpdateAdSetDto: {
      bidAmount?: number;
      bidStrategy?: "LOWEST_COST_WITHOUT_CAP" | "LOWEST_COST_WITH_BID_CAP" | "COST_CAP" | "LOWEST_COST_WITH_MIN_ROAS";
      budget?: components['schemas']["AdSetBudgetDto"];
      name?: string;
      platform: string;
      platformSpecificData?: components['schemas']["AdSetPlatformSpecificDataDto"];
      roasAverageFloor?: number;
      status?: "active" | "paused";
      valueRuleSetId?: string;
      valueRulesApplied?: boolean;
    };
    UpdateAdSetResponseDto: {
      adSetId: string;
      bidAmount?: number;
      bidStrategy?: "LOWEST_COST_WITHOUT_CAP" | "LOWEST_COST_WITH_BID_CAP" | "COST_CAP" | "LOWEST_COST_WITH_MIN_ROAS";
      budget?: components['schemas']["AdSetBudgetDto"];
      budgetLevel?: "adset";
      currency?: string;
      platformSpecificData?: components['schemas']["AdSetPlatformSpecificDataDto"];
      roasAverageFloor?: number | null;
      status?: "active" | "paused";
      statusSkipped?: number;
      statusUpdated?: number;
      updated: string[];
    };
    UpdateAdSetStatusDto: {
      platform: string;
      status: "active" | "paused";
    };
    UpdateAdSetStatusResponseDto: {
      message?: string;
      skipped: number;
      updated: number;
    };
    UpdateAdStatusDto: {
      platform?: string;
      status: "active" | "paused";
    };
    UpdateAdStatusResponseDto: {
      message?: string;
      skipped: number;
      updated: number;
    };
    UpdateAdTargetingDto: {
      advantage_audience?: 0 | 1;
      ageMax?: number;
      ageMin?: number;
      countries?: string[];
      interests?: components['schemas']["UpdateAdInterestDto"][];
      keywords?: string[];
      negativeKeywords?: string[];
    };
    UpdateAdTrackingTagsDto: {
      urlTags: components['schemas']["AdTrackingTagPairDto"][];
    };
    UpdateAdTrackingTagsResponseDto: {
      adId: string;
      creativeId: string;
      level: "creative";
      platform: string;
      urlTags: string;
    };
    UpdateAdValueRuleSetDto: {
      accountId: string;
      name: string;
      platform?: string;
      rules: components['schemas']["AdValueRuleDto"][];
    };
    UpdateAdValueRuleSetResponseDto: {
      message: string;
      name: string;
      rules: components['schemas']["AdValueRuleDto"][];
      valueRuleSetId: string;
    };
    UpdateAiAutomationSettingsDto: {
      enabled: boolean;
      monthlyCallCap: number;
    };
    UpdateAutoRechargeDto: {
      amountMicros?: number;
      amountUsd?: number;
      enabled?: boolean;
      thresholdMicros?: number;
      thresholdUsd?: number;
    };
    UpdateAutoUpgradeDto: {
      enabled: boolean;
    };
    UpdateAutomationAdAccountControlsRequestDto: {
      accountId: string;
      adAccountId: string;
      dailyRaiseLimit?: number | null;
      paused?: boolean;
    };
    UpdateAutomationControlsRequestDto: {
      paused: boolean;
    };
    UpdateAutomationRequestDto: {
      alert?: Record<string, unknown> | null;
      conditions?: Record<string, unknown>;
      limits?: Record<string, unknown>;
      name?: string;
      status?: "active" | "paused";
      steps?: Record<string, unknown>[];
      subjects?: Record<string, unknown>;
      trigger?: Record<string, unknown>;
    };
    UpdateBillingDetailsDto: {
      addressLine1?: string | null;
      addressLine2?: string | null;
      billingEmail?: string | null;
      city?: string | null;
      companyName?: string | null;
      country?: string | null;
      postalCode?: string | null;
      state?: string | null;
      taxId?: string | null;
      taxIdType?: string | null;
    };
    UpdateBlueskySettingsDto: {
      defaultLangs: string[] | null;
    };
    UpdateBroadcastDto: {
      description?: string | null;
      message?: string | null;
      name?: string;
      segmentFilters?: Record<string, unknown> | null;
      template?: Record<string, unknown> | null;
    };
    UpdateCalendarEventDto: {
      accountId: string;
      allDay?: boolean;
      busy?: boolean;
      calendarId?: string;
      conferencing?: "google_meet" | "teams";
      description?: string;
      end?: string;
      location?: string;
      metadata?: Record<string, string>;
      notifyParticipants?: "all" | "external" | "none";
      participants?: components['schemas']["CalendarParticipantInputDto"][];
      recurrence?: string[];
      reminders?: components['schemas']["CalendarRemindersInputDto"];
      start?: string;
      timezone?: string;
      title?: string;
      visibility?: "default" | "public" | "private";
    };
    UpdateCommentAutomationDto: {
      alsoMatchInDms?: boolean;
      audience?: Record<string, unknown> | null;
      buttons?: Record<string, unknown>[] | null;
      clickTag?: string | null;
      commentReply?: string | null;
      commentReplyDelaySeconds?: number;
      commentReplyVariations?: string[] | null;
      dmDelaySeconds?: number;
      dmMessage?: string | null;
      dmMessageVariations?: string[] | null;
      excludeKeywords?: string[] | null;
      followGate?: Record<string, unknown> | null;
      isActive?: boolean;
      keywords?: string[] | null;
      likeComment?: boolean;
      linkTracking?: boolean;
      matchMode?: string | null;
      name?: string;
      platformPostId?: string | null;
      postId?: string | null;
      postTitle?: string | null;
      sendDm?: boolean;
      template?: Record<string, unknown> | null;
      trigger?: string | null;
      typoTolerance?: boolean;
    };
    UpdateContactDto: {
      avatarUrl?: string | null;
      company?: string | null;
      displayName?: string | null;
      email?: string | null;
      isBlocked?: boolean;
      isSubscribed?: boolean;
      locale?: string | null;
      notes?: string | null;
      tags?: string[];
      timezone?: string | null;
    };
    UpdateContentAssetDto: {
      contentText?: string | null;
      description?: string | null;
      folder?: string | null;
      mediaId?: string | null;
      mimeType?: string | null;
      tags?: string[];
      title?: string;
      url?: string | null;
    };
    UpdateContentRetentionDto: {
      leadsRetentionDays?: number | null;
      mode?: "standard" | "none";
    };
    UpdateConversionDestinationRequestDto: {
      adAccountId: string;
      attributionType?: "LAST_TOUCH_BY_CAMPAIGN" | "LAST_TOUCH_BY_CONVERSION";
      enabled?: boolean;
      name?: string;
      postClickAttributionWindowSize?: 1 | 7 | 30 | 90 | 365;
      value?: components['schemas']["ConversionDestinationValueDto"];
      valueType?: "DYNAMIC" | "FIXED" | "NO_VALUE";
      viewThroughAttributionWindowSize?: 1 | 7 | 30 | 90 | 365;
    };
    UpdateCrmContactDto: {
      company?: string | null;
      email?: string | null;
      firstName?: string | null;
      lastName?: string | null;
      ownerId?: string | null;
      phone?: string | null;
      properties?: Record<string, string | number | boolean | null>;
    };
    UpdateCrmDealDto: {
      amount?: number | null;
      closeDate?: string | null;
      currency?: string;
      name?: string;
      ownerId?: string;
      properties?: Record<string, string | number | boolean | null>;
      stage?: string;
    };
    UpdateCrmSettingsDto: {
      contactDefaults?: Record<string, string>;
      createAs?: "lead" | "contact";
      dealCurrency?: string | null;
      logDeliveryStatus?: boolean;
      logMessages?: boolean;
      mirrorConversations?: boolean;
      qualifiedLeads?: components['schemas']["HubSpotQualifiedLeadsDto"];
      relayConversions?: boolean;
      reportDeals?: boolean;
      reportOpportunitiesToAds?: boolean;
      reportToAds?: boolean;
      syncAdLeads?: boolean;
      syncContacts?: boolean;
      useDealsAsResults?: boolean;
      useOpportunitiesInResults?: boolean;
      writeBackAttribution?: boolean;
    };
    UpdateCrmSettingsResponseDto: {
      account: components['schemas']["CrmSettingsDto"];
      message: string;
    };
    UpdateCustomDomainDto: {
      connectEnabled: boolean;
    };
    UpdateCustomFieldDto: {
      name?: string;
      options?: string[];
    };
    UpdateDiscordSettingsDto: {
      channelId?: string;
      webhookAvatarUrl?: string;
      webhookUsername?: string;
    };
    UpdateDiscordSettingsResponseDto: {
      account: components['schemas']["DiscordSettingsAccountDto"];
      message: string;
    };
    UpdateEmailDraftRequestDto: {
      accountId: string;
      attachments?: components['schemas']["EmailAttachmentInputDto"][];
      bcc?: components['schemas']["EmailAddressDto"][];
      cc?: components['schemas']["EmailAddressDto"][];
      html?: string;
      replyTo?: components['schemas']["EmailAddressDto"][];
      signatureId?: string | null;
      subject?: string;
      text?: string;
      to?: components['schemas']["EmailAddressDto"][];
    };
    UpdateEmailSignatureRequestDto: {
      defaultFor?: string[];
      html?: string;
      name?: string;
      text?: string | null;
    };
    UpdateFacebookPageDto: {
      selectedPageId: string;
    };
    UpdateFacebookPageImagesDto: {
      coverUrl?: string;
      pictureUrl?: string;
    };
    UpdateFacebookPageInfoDto: {
      about?: string;
      description?: string;
      emails?: string[];
      hours?: Record<string, string>;
      phone?: string;
      website?: string;
    };
    UpdateFacebookPageResponseDto: {
      message: string;
      selectedPage: components['schemas']["SelectedFacebookPageDto"];
    };
    UpdateFileDto: {
      accountId: string;
      name?: string;
      parentId?: string;
    };
    UpdateForwardingRuleDto: {
      apiSecret?: string;
      eventNameMap?: Record<string, string> | null;
      eventValues?: Record<string, {
        amount?: number;
        currency?: string;
        mode: "original" | "fixed" | "percent";
      }> | null;
      valueCondition?: components['schemas']["ForwardingRuleValueConditionDto"] | null;
      valueOverride?: components['schemas']["ForwardingRuleValueOverrideDto"];
    };
    UpdateGmbLocationDto: {
      accountId?: string;
      googleAccountId?: string;
      selectedLocationId: string;
    };
    UpdateGmbLocationResponseDto: {
      message: string;
      selectedLocation: components['schemas']["SelectedGoogleBusinessLocationDto"];
    };
    UpdateGohighlevelSettingsDto: {
      dealCurrency?: string | null;
      logDeliveryStatus?: boolean;
      logMessages?: boolean;
      mirrorConversations?: boolean;
      relayConversions?: boolean;
      reportToAds?: boolean;
      syncAdLeads?: boolean;
      syncContacts?: boolean;
      writeBackAttribution?: boolean;
    };
    UpdateGohighlevelSettingsResponseDto: {
      account: components['schemas']["GohighlevelSettingsDto"];
      message: string;
    };
    UpdateHubSpotSettingsDto: {
      contactDefaults?: Record<string, string>;
      logDeliveryStatus?: boolean;
      logMessages?: boolean;
      qualifiedLeads?: components['schemas']["HubSpotQualifiedLeadsDto"];
      reportDeals?: boolean;
      syncContacts?: boolean;
      useDealsAsResults?: boolean;
    };
    UpdateHubSpotSettingsResponseDto: {
      account: components['schemas']["HubSpotSettingsDto"];
      message: string;
    };
    UpdateImessageSenderDto: {
      callForwardingNumber?: string | null;
      contact?: components['schemas']["ImessageContactCardDto"];
      displayName?: string;
    };
    UpdateInboxConversationDataDto: {
      accountId?: string;
      id?: string;
      platform?: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "shopify" | "google_ads" | "tiktok_ads" | "pinterest_ads" | "x_ads" | "openai_ads" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "googleanalytics" | "googlesearchconsole" | "taboola_ads" | "outbrain_ads" | "tradedesk_ads" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "campaignmanager360" | "imessage" | "amazon_ads" | "reddit_ads" | "snapchat_ads" | "microsoft_ads" | "google" | "microsoft" | "imap" | "whopads" | "customendpoint" | "spotify_ads" | "quora_ads" | "nextdoor_ads" | "criteo_ads" | "adroll_ads" | "googletagmanager" | "tradedesk_dsp" | "applovin_ads" | "tiktokshop" | "viber" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "woocommerce" | "apple_ads";
      status?: "active" | "archived";
      updatedAt?: string;
    };
    UpdateInboxConversationRequestDto: {
      accountId: string;
      status: "active" | "archived";
    };
    UpdateInboxConversationResponseDto: {
      data?: components['schemas']["UpdateInboxConversationDataDto"];
      success?: boolean;
    };
    UpdateInboxSettingsDto: {
      inboxSyncEnabled: boolean;
    };
    UpdateLeadRequestDto: {
      accountId?: string;
      currency?: string;
      status: "new" | "contacted" | "unreachable" | "qualified" | "converted" | "disqualified";
      value?: number;
    };
    UpdateLeadResponseDto: {
      lead: components['schemas']["MetaLeadDto"];
      status: string;
    };
    UpdateMeAiProviderFallbackDto: {
      workspaceFallback: boolean;
    };
    UpdateMemberRoleDto: {
      role: "owner" | "admin" | "billing_admin" | "member" | "read_only";
    };
    UpdateNotificationSettingsDto: {
      accountDisconnects: boolean;
      accountHealthChanges: boolean;
      postFailures: boolean;
    };
    UpdateOAuthAppDto: {
      clientSecret?: string;
      label?: string;
    };
    UpdateOrgConnectionDto: {
      adminEmail?: string | null;
      allowedEmails?: string[] | null;
    };
    UpdatePaymentMethodDto: {
      isDefault?: boolean;
    };
    UpdatePostRecyclingDto: {
      contentVariations?: string[];
      enabled?: boolean;
      expireCount?: number | null;
      expireDate?: string | null;
      gap?: number;
      gapFreq?: "week" | "month";
      startDate?: string;
    };
    UpdatePostTemplateDto: {
      accountIds?: string[];
      assetIds?: string[];
      content?: string;
      name?: string;
      platformOptions?: Record<string, unknown>;
      queueId?: string | null;
      tags?: string[];
    };
    UpdateProfileDto: {
      color?: string;
      contentRetention?: "standard" | "none";
      description?: string;
      isDefault?: boolean;
      name?: string;
      timezone?: string;
    };
    UpdateQueueDto: {
      name?: string;
      slots?: components['schemas']["QueueSlotDto"][];
      timezone?: string;
    };
    UpdateQueueScheduleRequestDto: {
      active?: boolean;
      name?: string;
      profileId: string;
      queueId?: string;
      reshuffleExisting?: boolean;
      setAsDefault?: boolean;
      slots: components['schemas']["QueueScheduleSlotDto"][];
      timezone: string;
    };
    UpdateRssFeedDto: {
      feedUrl?: string;
      includeImage?: boolean;
      isActive?: boolean;
      maxItemsPerPoll?: number;
      name?: string;
      pollIntervalMinutes?: number;
      publishMode?: "draft" | "queue" | "publish_now";
      queueId?: string | null;
      tags?: string[];
      targetAccountIds?: string[];
      template?: string;
    };
    UpdateSalesSettingsRequestDto: {
      forwardSales: boolean;
    };
    UpdateSalesSettingsResponseDto: {
      account: components['schemas']["SalesSettingsDto"];
      message: string;
    };
    UpdateSalesforceSettingsDto: {
      createAs?: "lead" | "contact";
      logDeliveryStatus?: boolean;
      logMessages?: boolean;
      reportOpportunitiesToAds?: boolean;
      syncContacts?: boolean;
      useOpportunitiesInResults?: boolean;
    };
    UpdateSalesforceSettingsResponseDto: {
      account: components['schemas']["SalesforceSettingsDto"];
      message: string;
    };
    UpdateSequenceDto: {
      description?: string | null;
      exitOnReply?: boolean;
      exitOnUnsubscribe?: boolean;
      name?: string;
      steps?: components['schemas']["SequenceStepInputDto"][];
    };
    UpdateSlackSettingsDto: {
      defaultIconUrl?: string;
      defaultUsername?: string;
    };
    UpdateStoreSettingsRequestDto: {
      forwardOrders: boolean;
    };
    UpdateStoreSettingsResponseDto: {
      account: components['schemas']["StoreSettingsDto"];
      message: string;
    };
    UpdateStripeSettingsRequestDto: {
      forwardSales: boolean;
    };
    UpdateStripeSettingsResponseDto: {
      account: components['schemas']["StripeSettingsDto"];
      message: string;
    };
    UpdateTrackingLinkDto: {
      campaign?: components['schemas']["TrackingCampaignDto"] | null;
      destinations?: components['schemas']["TrackingDestinationDto"][];
      name?: string;
      status?: "active" | "paused";
    };
    UpdateTrackingSiteDto: {
      consentMode?: "eu_opt_in" | "opt_in" | "opt_out";
      domains?: string[];
      name?: string;
      proxyPath?: string | null;
    };
    UpdateTrackingTagDto: {
      automaticMatchingFields?: Array<"em" | "ph" | "fn" | "ln" | "ge" | "db" | "ct" | "st" | "zp" | "country" | "external_id">;
      dataUseSetting?: "advertising_and_analytics" | "analytics_only" | "empty";
      enableAutomaticMatching?: boolean;
      firstPartyCookieStatus?: "empty" | "first_party_cookie_disabled" | "first_party_cookie_enabled";
      name?: string;
    };
    UpdateWebhookSettingsDto: {
      _id?: string;
      accountIds?: string[];
      customHeaders?: Record<string, string>;
      disabledResourceGroups?: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks">;
      events?: Array<"post.scheduled" | "post.published" | "post.failed" | "post.partial" | "post.cancelled" | "post.recycled" | "post.platform.published" | "post.platform.failed" | "post.platform.deleted" | "post.tiktok.url_resolved" | "post.platform.action_required" | "post.platform.action_resolved" | "post.external.created" | "post.external.updated" | "post.external.deleted" | "post.approval_requested" | "post.approved" | "post.rejected" | "account.connected" | "account.health_changed" | "account.disconnected" | "account.ads.initial_sync_completed" | "message.received" | "message.sent" | "message.edited" | "message.deleted" | "message.delivered" | "message.read" | "message.failed" | "conversation.started" | "conversation.referred" | "reaction.received" | "referral.received" | "comment.received" | "review.new" | "review.updated" | "whatsapp.template.status_updated" | "whatsapp.template.category_updated" | "whatsapp.account.name_status_updated" | "whatsapp.automatic_event" | "lead.received" | "ad.status_changed" | "conversion.received" | "conversion.delivered" | "conversion.failed" | "conversion.delivery_failed" | "workflow.run.started" | "workflow.run.completed" | "workflow.run.failed" | "contact.tag_added" | "contact.tag_removed" | "contact.field_changed" | "sequence.enrolled" | "sequence.exited" | "whatsapp.account.status_updated" | "whatsapp.account.health_updated" | "api.changelog.published" | "ad_rule.triggered" | "tracking_site.ready" | "tracking_site.status_changed" | "balance.low" | "balance.empty" | "balance.charged" | "billing.publishing_blocked" | "billing.publishing_unblocked" | "account.rate_limited" | "account.recovered" | "account.restricted" | "account.permissions_changed" | "account.ads.sync_failed" | "account.ads.sync_recovered" | "account.privacy_request" | "whatsapp.account.quality_updated" | "whatsapp.account.alert_received" | "ad.created" | "ad.updated" | "ad.review.approved" | "ad.review.rejected" | "ad.delivery_issue" | "ad.video.processed" | "ad_account.status_changed" | "ad_change.staged" | "ad_change.confirmed" | "ad_change.failed" | "ad_set.created" | "ad_set.updated" | "campaign.created" | "campaign.updated" | "campaign.status_changed" | "campaign.budget.depleted" | "job.succeeded" | "job.failed" | "analytics.synced" | "post.tracking_completed" | "post.authenticity_changed" | "automation.action.applied" | "automation.action.failed" | "automation.action.unknown" | "automation.alert.opened" | "automation.alert.escalated" | "automation.alert.resolved" | "automation.check.completed" | "automation.run.completed" | "automation.run.failed" | "automation.run.exited" | "automation.run.clicked" | "mention.received" | "conversation.control_changed">;
      isActive?: boolean;
      name?: string;
      payloadFormat?: "zumpo" | "zernio";
      profileIds?: string[];
      secret?: string;
      url?: string;
      webhookId?: string;
    };
    UpdateWelcomeScreenDto: {
      brandName?: string;
      logoUrl?: string;
      showByDefault: boolean;
      theme?: Record<string, unknown>;
    };
    UpdateWhatsAppBusinessProfileDto: {
      about?: string;
      accountId: string;
      address?: string;
      description?: string;
      email?: string;
      profilePictureHandle?: string;
      vertical?: string;
      websites?: string[];
    };
    UpdateWhatsAppCommerceSettingsDto: {
      accountId: string;
      catalogAccountId?: string;
      isCartEnabled?: boolean;
      isCatalogVisible?: boolean;
    };
    UpdateWhatsAppDisplayNameDto: {
      accountId: string;
      displayName: string;
    };
    UpdateWhatsAppDisplayNameResponseDto: {
      displayName: components['schemas']["PendingWhatsAppDisplayNameDto"];
      message: string;
      success: true;
    };
    UpdateWhatsAppFlowDto: {
      accountId: string;
      categories?: Array<"SIGN_UP" | "SIGN_IN" | "APPOINTMENT_BOOKING" | "LEAD_GENERATION" | "CONTACT_US" | "CUSTOMER_SUPPORT" | "SURVEY" | "OTHER">;
      endpointUri?: string;
      name?: string;
    };
    UpdateWhatsAppGroupDto: {
      description?: string;
      joinApprovalMode?: "approval_required" | "auto_approve";
      subject?: string;
    };
    UpdateWorkflowDto: {
      accountId?: string;
      description?: string | null;
      edges?: components['schemas']["WorkflowEdgeDto"][];
      entryNodeId?: string | null;
      name?: string;
      nodes?: components['schemas']["WorkflowNodeDto"][];
    };
    UpdateWorkspaceDto: {
      name: string;
    };
    UploadAdImageDto: {
      accountId: string;
      adAccountId: string;
      filename?: string;
      imageBase64: string;
      platform?: string;
    };
    UploadAdImageResponseDto: {
      adAccountId: string;
      image: components['schemas']["UploadedAdImageDto"];
    };
    UploadAdVideoDto: {
      accountId: string;
      adAccountId: string;
      filename?: string;
      videoBase64?: string;
      videoUrl?: string;
    };
    UploadAdVideoResponseDto: {
      adAccountId: string;
      video: components['schemas']["UploadedAdVideoDto"];
    };
    UploadBusinessAgentFileDto: {
      fileName?: string;
      url: string;
    };
    UploadCampaignResultsRequestDto: {
      rows: components['schemas']["CampaignResultRowDto"][];
    };
    UploadCampaignResultsResponseDto: {
      rows: number;
      status: "queued";
      uploadId: string;
    };
    UploadFileFromUrlDto: {
      accountId: string;
      contentType: string;
      convertTo?: "application/vnd.google-apps.document" | "application/vnd.google-apps.spreadsheet" | "application/vnd.google-apps.presentation";
      name: string;
      parentId?: string;
      url: string;
    };
    UploadWhatsAppFlowJsonDto: {
      accountId: string;
      flow_json: Record<string, unknown> | string;
    };
    UploadWhatsAppFlowJsonResponseDto: {
      success: true;
      validation_errors: components['schemas']["WhatsAppFlowValidationErrorDto"][];
    };
    UploadedAdImageDto: {
      hash: string;
      url: string;
    };
    UploadedAdVideoDto: {
      id: string;
      thumbnailUrl: string | null;
    };
    UsageMeteringDayDto: {
      accounts: number;
      ads: number;
      automations: number;
      calls: number;
      credits: number;
      date: string;
      dlc: number;
      imessage: number;
      messages: number;
      numbers: number;
      other: number;
      rcs: number;
      sms: number;
      verify: number;
      websiteEvents: number;
      xApi: number;
    };
    UsageMeteringDto: {
      days: components['schemas']["UsageMeteringDayDto"][];
      granularity: "day" | "month" | "total";
      lineItems: components['schemas']["UsageMeteringLineItemDto"][];
      period: components['schemas']["UsageMeteringPeriodDto"];
      supported: boolean;
      totals: components['schemas']["UsageMeteringTotalsDto"];
    };
    UsageMeteringLineItemDto: {
      name: string;
      paidFrom?: "balance";
      product: "accounts" | "numbers" | "imessage" | "rcs" | "calls" | "sms" | "messages" | "verify" | "dlc" | "xApi" | "ads" | "automations" | "websiteEvents" | "credits" | "other";
      quantity: number;
      totalUsd: number;
    };
    UsageMeteringPeriodDto: {
      end: string;
      source: "window";
      start: string;
    };
    UsageMeteringTotalsDto: {
      accounts: number;
      ads: number;
      automations: number;
      calls: number;
      credits: number;
      dlc: number;
      imessage: number;
      messages: number;
      numbers: number;
      other: number;
      rcs: number;
      sms: number;
      total: number;
      verify: number;
      websiteEvents: number;
      xApi: number;
    };
    UsageSnapshotDto: {
      quota: components['schemas']["PlatformQuotaUsageDto"][];
    };
    UsageSpendAttributionDto: {
      accountId: string | null;
      profileId: string | null;
    };
    UsageSpendBucketDto: {
      byCategory: Record<string, number>;
      events: number;
      period: string;
      totalCents: number;
      totalUsd: number;
    };
    UsageSpendReportDto: {
      attribution: components['schemas']["UsageSpendAttributionDto"];
      buckets: components['schemas']["UsageSpendBucketDto"][];
      currency: "USD";
      from: string;
      granularity: "day" | "month" | "total";
      to: string;
      totals: components['schemas']["UsageSpendTotalsDto"];
    };
    UsageSpendTotalsDto: {
      events: number;
      totalCents: number;
      totalUsd: number;
    };
    UsageWindowDto: {
      end: string;
      start: string;
    };
    ValidateAdBoostRequestDto: {
      ageMax?: number;
      ageMin?: number;
      budgetAmount?: number;
      countries?: string[];
      currency?: string;
      destinationUrl?: string;
      durationDays?: number;
      goal?: "engagement" | "traffic" | "leads" | "messages";
      platformPostId?: string;
      postId?: string;
    };
    ValidateAdCampaignRequestDto: {
      budgetAmount?: number;
      budgetType?: "daily" | "lifetime";
      countries?: string[];
      currency?: string;
      dsaBeneficiary?: string;
      dsaPayor?: string;
      endTime?: string;
      name?: string;
      objective?: "engagement" | "page_likes" | "traffic" | "awareness" | "lead_generation" | "lead_conversion" | "conversions" | "app_promotion" | "catalog_sales" | "OUTCOME_AWARENESS" | "OUTCOME_TRAFFIC" | "OUTCOME_ENGAGEMENT" | "OUTCOME_LEADS" | "OUTCOME_APP_PROMOTION" | "OUTCOME_SALES" | "leads" | "sales" | "reach" | "video_views" | "messages" | "store_traffic";
      specialAdCategories?: string[];
      startTime?: string;
      status?: "ACTIVE" | "PAUSED";
    };
    ValidateAdCreativeCarouselCardDto: {
      description?: string;
      destinationUrl?: string;
      headline?: string;
      imageHash?: string;
      mediaUrl?: string;
    };
    ValidateAdCreativeRequestDto: {
      callToAction?: string;
      carouselCards?: components['schemas']["ValidateAdCreativeCarouselCardDto"][];
      description?: string;
      destinationUrl?: string;
      format?: "image" | "video" | "carousel";
      headline?: string;
      imageHash?: string;
      mediaUrls?: string[];
      name?: string;
      primaryText?: string;
      videoId?: string;
    };
    ValidateAdMessagingRequestDto: {
      channel?: "whatsapp" | "messenger" | "instagram_direct";
      countries?: string[];
      currency?: string;
      dailyBudget?: number;
      greetingText?: string;
      headline?: string;
      iceBreakers?: string[];
      name?: string;
      pageId?: string;
      primaryText?: string;
      whatsappPhoneNumber?: string;
    };
    ValidateAdRequestDto: {
      adSetId?: string;
      ageMax?: number;
      ageMin?: number;
      callToAction?: string;
      campaignId?: string;
      countries?: string[];
      creativeId?: string;
      currency?: string;
      dailyBudget?: number;
      destinationUrl?: string;
      headline?: string;
      name?: string;
      primaryText?: string;
    };
    ValidateDocumentMediaItemDto: {
      filename?: string;
      instagramThumbnail?: string;
      mimeType: "application/pdf" | "application/zip" | "application/octet-stream";
      size?: number;
      sizeBytes?: number;
      thumbnail?: string;
      tiktokProcessed?: boolean;
      title?: string;
      type: "document";
      url?: string;
    } & ({
      size: unknown;
    } | {
      sizeBytes: unknown;
    });
    ValidateGifMediaItemDto: {
      altText?: string;
      aspectRatio?: string;
      filename?: string;
      instagramThumbnail?: string;
      mimeType?: "image/gif";
      size?: number;
      sizeBytes?: number;
      thumbnail?: string;
      tiktokProcessed?: boolean;
      title?: string;
      type: "gif";
      url?: string;
    } & ({
      size: unknown;
    } | {
      sizeBytes: unknown;
    });
    ValidateImageMediaItemDto: {
      altText?: string;
      aspectRatio?: string;
      filename?: string;
      instagramThumbnail?: string;
      mimeType: string;
      size?: number;
      sizeBytes?: number;
      thumbnail?: string;
      tiktokProcessed?: boolean;
      title?: string;
      type: "image";
      url?: string;
    } & ({
      size: unknown;
    } | {
      sizeBytes: unknown;
    });
    ValidateMediaItemMetadataDto: {
      filename?: string;
      instagramThumbnail?: string;
      size?: number;
      sizeBytes?: number;
      thumbnail?: string;
      tiktokProcessed?: boolean;
      title?: string;
      url?: string;
    };
    ValidateMediaPlatformLimitDto: {
      limit: number;
      limitFormatted: string;
      withinLimit: boolean;
    };
    ValidateMediaRequestDto: {
      url: string;
    };
    ValidateMediaResponseDto: {
      contentType?: string;
      error?: string;
      platformLimits?: Record<string, components['schemas']["ValidateMediaPlatformLimitDto"]>;
      size?: number | null;
      sizeFormatted?: string;
      type?: "image" | "video" | "unknown";
      url: string;
      valid: boolean;
    };
    ValidatePostDto: {
      content?: string;
      mediaItems?: components['schemas']["ValidatePostMediaItemDto"][];
      platforms: components['schemas']["ValidatePostPlatformDto"][];
    };
    ValidatePostErrorDto: {
      error: string;
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "googlebusiness";
    };
    ValidatePostJobBodyDto: {
      csv: string;
      defaultAccountIds?: string[];
      timezone?: string;
    };
    ValidatePostLengthPlatformDto: {
      count: number;
      limit: number;
      valid: boolean;
    };
    ValidatePostLengthRequestDto: {
      text: string;
    };
    ValidatePostLengthResponseDto: {
      platforms: Record<string, components['schemas']["ValidatePostLengthPlatformDto"]>;
      text: string;
    };
    ValidatePostMediaItemDto: components['schemas']["ValidateImageMediaItemDto"] | components['schemas']["ValidateVideoMediaItemDto"] | components['schemas']["ValidateGifMediaItemDto"] | components['schemas']["ValidateDocumentMediaItemDto"];
    ValidatePostPlatformDto: {
      accountId?: string;
      customContent?: string;
      customMedia?: components['schemas']["ValidatePostMediaItemDto"][];
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "googlebusiness";
      platformSpecificData?: Record<string, unknown>;
    };
    ValidatePostResponseDto: {
      errors?: components['schemas']["ValidatePostErrorDto"][];
      issues: components['schemas']["ValidationIssueDto"][];
      message?: string;
      valid: boolean;
      warnings: components['schemas']["ValidatePostWarningDto"][];
    };
    ValidatePostWarningDto: {
      platform: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "google_business" | "snapchat" | "mastodon" | "googlebusiness";
      warning: string;
    };
    ValidateStoreOrderEditAddLineItemDto: {
      quantity: number;
      sku?: string;
      variantId?: string;
    };
    ValidateStoreOrderEditRequestDto: {
      addLineItems?: components['schemas']["ValidateStoreOrderEditAddLineItemDto"][];
      email?: string;
      note?: string;
      notifyCustomer?: boolean;
      removeLineItemIds?: string[];
      shippingAddress?: components['schemas']["ValidateStoreOrderShippingAddressDto"];
      tags?: string[];
      updateQuantities?: components['schemas']["ValidateStoreOrderEditUpdateQuantityDto"][];
    };
    ValidateStoreOrderEditUpdateQuantityDto: {
      lineItemId: string;
      quantity: number;
    };
    ValidateStoreOrderRefundLineItemDto: {
      amount?: number;
      lineItemId: string;
      quantity: number;
    };
    ValidateStoreOrderRefundRequestDto: {
      amount?: number;
      currency?: string;
      lineItems?: components['schemas']["ValidateStoreOrderRefundLineItemDto"][];
      note?: string;
      notifyCustomer?: boolean;
      reason?: string;
      restock?: boolean;
    };
    ValidateStoreOrderShippingAddressDto: {
      address1?: string;
      address2?: string;
      city?: string;
      company?: string;
      countryCode?: string;
      firstName?: string;
      lastName?: string;
      phone?: string;
      postalCode?: string;
      province?: string;
    };
    ValidateVideoMediaItemDto: {
      aspectRatio?: string;
      durationSec?: number;
      filename?: string;
      instagramThumbnail?: string;
      mimeType: string;
      size?: number;
      sizeBytes?: number;
      thumbnail?: string;
      tiktokProcessed?: boolean;
      title?: string;
      type: "video";
      url?: string;
    } & ({
      size: unknown;
    } | {
      sizeBytes: unknown;
    });
    ValidateWhatsAppNumberKycAddressDto: {
      administrative_area?: string;
      country: string;
      locality: string;
      postal_code: string;
      street_address: string;
    };
    ValidateWhatsAppNumberKycAddressResponseDto: {
      ok: true;
      skipped: boolean;
    };
    ValidatedSubredditDto: {
      allowImages: boolean;
      allowVideos: boolean;
      description: string;
      isNSFW: boolean;
      name: string;
      subscribers: number;
      title: string;
      type: "public" | "restricted";
    };
    ValidationIssueDto: {
      code: string;
      message: string;
      param?: string;
    };
    VerificationDto: {
      attempts: number;
      channel: "sms" | "whatsapp";
      createdAt: string;
      deliveryErrorCode: number | null;
      deliveryStatus: "delivered" | "read" | "failed" | null;
      expiresAt: string;
      id: string;
      lastSentAt: string | null;
      maxAttempts: number;
      resend?: boolean;
      sendCount: number;
      status: "pending" | "approved" | "expired" | "max_attempts_reached" | "canceled" | "delivery_failed";
      to: string;
    };
    VerifyEmailDto: {
      token: string;
    };
    VerifyEmailResultDto: {
      verified: boolean;
    };
    VerifyOrgConnectionDto: {
      email?: string;
    };
    VerifyWhatsAppCodeDto: {
      code: string;
    };
    VerifyWhatsAppCodeResponseDto: {
      accountId: string;
      phoneNumberId: string;
      verified: boolean;
    };
    ViberConnectResponseDto: {
      account: components['schemas']["ConnectedMessagingAccountDto"];
      message: string;
      nextSteps: string[];
      redirectUrl?: string;
      webhook: components['schemas']["ViberWebhookDto"];
    };
    ViberCredentialsRequestDto: {
      authToken: string;
      botName?: string;
      redirect_url?: string;
      state: string;
    };
    ViberWebhookDto: {
      configured: boolean;
      detail?: string;
      previousUrl?: string;
      url: string;
    };
    VideoRetentionPointDto: {
      checkpoint?: "start" | "hook_2s" | "hold_6s" | "completion" | "sample";
      progressPercent?: number;
      retentionPercent: number;
      second: number;
    };
    VoiceCallDto: {
      answeredAt: string | null;
      costMicros: number;
      createdAt: string;
      direction: "outbound" | "inbound";
      durationSeconds: number;
      endedAt: string | null;
      errorCode: string | null;
      from: string;
      id: string;
      profileId: string;
      providerCallControlId: string | null;
      providerCallSessionId: string | null;
      recordingUrl: string | null;
      startedAt: string;
      status: "initiated" | "ringing" | "answered" | "completed" | "failed" | "busy" | "no_answer";
      to: string;
      updatedAt: string;
    };
    VoiceCallEstimateDto: {
      connectionFeeUsd: number;
      currency: string;
      perMinuteUsd: number;
      to: string;
    };
    VoiceCallListDto: {
      calls: components['schemas']["VoiceCallDto"][];
      count: number;
    };
    VoiceCallRecordingDto: {
      callId: string;
      recordingUrl: string | null;
      status: "available" | "processing" | "unavailable";
    };
    WebflowSiteTokenConnectDto: {
      profileId: string;
      reconnectAccountId?: string;
      siteToken: string;
    };
    WebhookCredentialsDto: {
      customHeaders: Record<string, string>;
      id: string;
      signingSecret: string | null;
    };
    WebhookDeleteResponseDto: {
      success: boolean;
    };
    WebhookDeliveryLogDto: {
      attempt: number;
      createdAt: string;
      durationMs: number | null;
      eventId: string;
      id: string;
      nextRetryAt: string | null;
      responseBody: string | null;
      status: string;
      statusCode: number | null;
    };
    WebhookDeliveryLogListDto: {
      data: components['schemas']["WebhookDeliveryLogDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    WebhookDeliveryStatsDto: {
      stats: Record<string, components['schemas']["WebhookDeliveryStatsEntryDto"]>;
    };
    WebhookDeliveryStatsEntryDto: {
      failed: number;
      lastAt: string | null;
      total: number;
    };
    WebhookEndpointCreatedDto: {
      enabled: boolean;
      events: Array<"post.scheduled" | "post.published" | "post.failed" | "post.partial" | "post.cancelled" | "post.recycled" | "post.platform.published" | "post.platform.failed" | "post.platform.deleted" | "post.tiktok.url_resolved" | "post.platform.action_required" | "post.platform.action_resolved" | "post.external.created" | "post.external.updated" | "post.external.deleted" | "post.approval_requested" | "post.approved" | "post.rejected" | "account.connected" | "account.health_changed" | "account.disconnected" | "account.ads.initial_sync_completed" | "message.received" | "message.sent" | "message.edited" | "message.deleted" | "message.delivered" | "message.read" | "message.failed" | "conversation.started" | "conversation.referred" | "reaction.received" | "referral.received" | "comment.received" | "review.new" | "review.updated" | "whatsapp.template.status_updated" | "whatsapp.template.category_updated" | "whatsapp.account.name_status_updated" | "whatsapp.automatic_event" | "lead.received" | "ad.status_changed" | "conversion.received" | "conversion.delivered" | "conversion.failed" | "conversion.delivery_failed" | "workflow.run.started" | "workflow.run.completed" | "workflow.run.failed" | "contact.tag_added" | "contact.tag_removed" | "contact.field_changed" | "sequence.enrolled" | "sequence.exited" | "whatsapp.account.status_updated" | "whatsapp.account.health_updated" | "api.changelog.published" | "ad_rule.triggered" | "tracking_site.ready" | "tracking_site.status_changed" | "balance.low" | "balance.empty" | "balance.charged" | "billing.publishing_blocked" | "billing.publishing_unblocked" | "account.rate_limited" | "account.recovered" | "account.restricted" | "account.permissions_changed" | "account.ads.sync_failed" | "account.ads.sync_recovered" | "account.privacy_request" | "whatsapp.account.quality_updated" | "whatsapp.account.alert_received" | "ad.created" | "ad.updated" | "ad.review.approved" | "ad.review.rejected" | "ad.delivery_issue" | "ad.video.processed" | "ad_account.status_changed" | "ad_change.staged" | "ad_change.confirmed" | "ad_change.failed" | "ad_set.created" | "ad_set.updated" | "campaign.created" | "campaign.updated" | "campaign.status_changed" | "campaign.budget.depleted" | "job.succeeded" | "job.failed" | "analytics.synced" | "post.tracking_completed" | "post.authenticity_changed" | "automation.action.applied" | "automation.action.failed" | "automation.action.unknown" | "automation.alert.opened" | "automation.alert.escalated" | "automation.alert.resolved" | "automation.check.completed" | "automation.run.completed" | "automation.run.failed" | "automation.run.exited" | "automation.run.clicked" | "mention.received" | "conversation.control_changed">;
      id: string;
      secret: string;
      url: string;
    };
    WebhookEndpointDto: {
      enabled: boolean;
      events: Array<"post.scheduled" | "post.published" | "post.failed" | "post.partial" | "post.cancelled" | "post.recycled" | "post.platform.published" | "post.platform.failed" | "post.platform.deleted" | "post.tiktok.url_resolved" | "post.platform.action_required" | "post.platform.action_resolved" | "post.external.created" | "post.external.updated" | "post.external.deleted" | "post.approval_requested" | "post.approved" | "post.rejected" | "account.connected" | "account.health_changed" | "account.disconnected" | "account.ads.initial_sync_completed" | "message.received" | "message.sent" | "message.edited" | "message.deleted" | "message.delivered" | "message.read" | "message.failed" | "conversation.started" | "conversation.referred" | "reaction.received" | "referral.received" | "comment.received" | "review.new" | "review.updated" | "whatsapp.template.status_updated" | "whatsapp.template.category_updated" | "whatsapp.account.name_status_updated" | "whatsapp.automatic_event" | "lead.received" | "ad.status_changed" | "conversion.received" | "conversion.delivered" | "conversion.failed" | "conversion.delivery_failed" | "workflow.run.started" | "workflow.run.completed" | "workflow.run.failed" | "contact.tag_added" | "contact.tag_removed" | "contact.field_changed" | "sequence.enrolled" | "sequence.exited" | "whatsapp.account.status_updated" | "whatsapp.account.health_updated" | "api.changelog.published" | "ad_rule.triggered" | "tracking_site.ready" | "tracking_site.status_changed" | "balance.low" | "balance.empty" | "balance.charged" | "billing.publishing_blocked" | "billing.publishing_unblocked" | "account.rate_limited" | "account.recovered" | "account.restricted" | "account.permissions_changed" | "account.ads.sync_failed" | "account.ads.sync_recovered" | "account.privacy_request" | "whatsapp.account.quality_updated" | "whatsapp.account.alert_received" | "ad.created" | "ad.updated" | "ad.review.approved" | "ad.review.rejected" | "ad.delivery_issue" | "ad.video.processed" | "ad_account.status_changed" | "ad_change.staged" | "ad_change.confirmed" | "ad_change.failed" | "ad_set.created" | "ad_set.updated" | "campaign.created" | "campaign.updated" | "campaign.status_changed" | "campaign.budget.depleted" | "job.succeeded" | "job.failed" | "analytics.synced" | "post.tracking_completed" | "post.authenticity_changed" | "automation.action.applied" | "automation.action.failed" | "automation.action.unknown" | "automation.alert.opened" | "automation.alert.escalated" | "automation.alert.resolved" | "automation.check.completed" | "automation.run.completed" | "automation.run.failed" | "automation.run.exited" | "automation.run.clicked" | "mention.received" | "conversation.control_changed">;
      id: string;
      url: string;
    };
    WebhookEndpointListDto: {
      data: components['schemas']["WebhookEndpointDto"][];
      hasMore: boolean;
      nextCursor: string | null;
    };
    WebhookLogFacetCountsDto: {
      latencyAvgMs: number;
      latencyP95Ms: number;
      status: Record<string, number>;
    };
    WebhookLogFacetsDto: {
      facets: components['schemas']["WebhookLogFacetCountsDto"];
    };
    WebhookLogHistogramBucketDto: {
      bucket: string;
      errors: number;
      total: number;
    };
    WebhookLogHistogramDto: {
      buckets: components['schemas']["WebhookLogHistogramBucketDto"][];
    };
    WebhookResubscriptionDto: {
      appSubscribed: boolean;
      instagramUserId?: string;
      leadgen: boolean;
      missingFields: string[];
      pageId?: string;
      resubscribed: boolean;
      subscribedFields: string[];
      warning: string | null;
    };
    WebhookSettingsCreateResponseDto: {
      success: boolean;
      webhook: components['schemas']["WebhookSettingsCreatedDto"];
    };
    WebhookSettingsCreatedDto: {
      _id: string;
      accountIds: string[];
      autoDisabledAt: string | null;
      customHeaders: Record<string, string>;
      disabledResourceGroups: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks">;
      events: Array<"post.scheduled" | "post.published" | "post.failed" | "post.partial" | "post.cancelled" | "post.recycled" | "post.platform.published" | "post.platform.failed" | "post.platform.deleted" | "post.tiktok.url_resolved" | "post.platform.action_required" | "post.platform.action_resolved" | "post.external.created" | "post.external.updated" | "post.external.deleted" | "post.approval_requested" | "post.approved" | "post.rejected" | "account.connected" | "account.health_changed" | "account.disconnected" | "account.ads.initial_sync_completed" | "message.received" | "message.sent" | "message.edited" | "message.deleted" | "message.delivered" | "message.read" | "message.failed" | "conversation.started" | "conversation.referred" | "reaction.received" | "referral.received" | "comment.received" | "review.new" | "review.updated" | "whatsapp.template.status_updated" | "whatsapp.template.category_updated" | "whatsapp.account.name_status_updated" | "whatsapp.automatic_event" | "lead.received" | "ad.status_changed" | "conversion.received" | "conversion.delivered" | "conversion.failed" | "conversion.delivery_failed" | "workflow.run.started" | "workflow.run.completed" | "workflow.run.failed" | "contact.tag_added" | "contact.tag_removed" | "contact.field_changed" | "sequence.enrolled" | "sequence.exited" | "whatsapp.account.status_updated" | "whatsapp.account.health_updated" | "api.changelog.published" | "ad_rule.triggered" | "tracking_site.ready" | "tracking_site.status_changed" | "balance.low" | "balance.empty" | "balance.charged" | "billing.publishing_blocked" | "billing.publishing_unblocked" | "account.rate_limited" | "account.recovered" | "account.restricted" | "account.permissions_changed" | "account.ads.sync_failed" | "account.ads.sync_recovered" | "account.privacy_request" | "whatsapp.account.quality_updated" | "whatsapp.account.alert_received" | "ad.created" | "ad.updated" | "ad.review.approved" | "ad.review.rejected" | "ad.delivery_issue" | "ad.video.processed" | "ad_account.status_changed" | "ad_change.staged" | "ad_change.confirmed" | "ad_change.failed" | "ad_set.created" | "ad_set.updated" | "campaign.created" | "campaign.updated" | "campaign.status_changed" | "campaign.budget.depleted" | "job.succeeded" | "job.failed" | "analytics.synced" | "post.tracking_completed" | "post.authenticity_changed" | "automation.action.applied" | "automation.action.failed" | "automation.action.unknown" | "automation.alert.opened" | "automation.alert.escalated" | "automation.alert.resolved" | "automation.check.completed" | "automation.run.completed" | "automation.run.failed" | "automation.run.exited" | "automation.run.clicked" | "mention.received" | "conversation.control_changed">;
      failureCount: number;
      isActive: boolean;
      lastFiredAt: string | null;
      name: string;
      payloadFormat: "zumpo" | "zernio";
      profileIds: string[];
      secret: string;
      url: string;
    };
    WebhookSettingsDto: {
      _id: string;
      accountIds: string[];
      autoDisabledAt: string | null;
      customHeaders: Record<string, string>;
      disabledResourceGroups: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks">;
      events: Array<"post.scheduled" | "post.published" | "post.failed" | "post.partial" | "post.cancelled" | "post.recycled" | "post.platform.published" | "post.platform.failed" | "post.platform.deleted" | "post.tiktok.url_resolved" | "post.platform.action_required" | "post.platform.action_resolved" | "post.external.created" | "post.external.updated" | "post.external.deleted" | "post.approval_requested" | "post.approved" | "post.rejected" | "account.connected" | "account.health_changed" | "account.disconnected" | "account.ads.initial_sync_completed" | "message.received" | "message.sent" | "message.edited" | "message.deleted" | "message.delivered" | "message.read" | "message.failed" | "conversation.started" | "conversation.referred" | "reaction.received" | "referral.received" | "comment.received" | "review.new" | "review.updated" | "whatsapp.template.status_updated" | "whatsapp.template.category_updated" | "whatsapp.account.name_status_updated" | "whatsapp.automatic_event" | "lead.received" | "ad.status_changed" | "conversion.received" | "conversion.delivered" | "conversion.failed" | "conversion.delivery_failed" | "workflow.run.started" | "workflow.run.completed" | "workflow.run.failed" | "contact.tag_added" | "contact.tag_removed" | "contact.field_changed" | "sequence.enrolled" | "sequence.exited" | "whatsapp.account.status_updated" | "whatsapp.account.health_updated" | "api.changelog.published" | "ad_rule.triggered" | "tracking_site.ready" | "tracking_site.status_changed" | "balance.low" | "balance.empty" | "balance.charged" | "billing.publishing_blocked" | "billing.publishing_unblocked" | "account.rate_limited" | "account.recovered" | "account.restricted" | "account.permissions_changed" | "account.ads.sync_failed" | "account.ads.sync_recovered" | "account.privacy_request" | "whatsapp.account.quality_updated" | "whatsapp.account.alert_received" | "ad.created" | "ad.updated" | "ad.review.approved" | "ad.review.rejected" | "ad.delivery_issue" | "ad.video.processed" | "ad_account.status_changed" | "ad_change.staged" | "ad_change.confirmed" | "ad_change.failed" | "ad_set.created" | "ad_set.updated" | "campaign.created" | "campaign.updated" | "campaign.status_changed" | "campaign.budget.depleted" | "job.succeeded" | "job.failed" | "analytics.synced" | "post.tracking_completed" | "post.authenticity_changed" | "automation.action.applied" | "automation.action.failed" | "automation.action.unknown" | "automation.alert.opened" | "automation.alert.escalated" | "automation.alert.resolved" | "automation.check.completed" | "automation.run.completed" | "automation.run.failed" | "automation.run.exited" | "automation.run.clicked" | "mention.received" | "conversation.control_changed">;
      failureCount: number;
      isActive: boolean;
      lastFiredAt: string | null;
      name: string;
      payloadFormat: "zumpo" | "zernio";
      profileIds: string[];
      url: string;
    };
    WebhookSettingsListDto: {
      webhooks: components['schemas']["WebhookSettingsDto"][];
    };
    WebhookSettingsMutationResponseDto: {
      success: boolean;
      webhook: components['schemas']["WebhookSettingsDto"];
    };
    WebhookSubscriptionDto: {
      appSubscribed: boolean;
      instagramUserId?: string;
      leadgen: boolean;
      missingFields: string[];
      pageId?: string;
      subscribedFields: string[];
      warning: string | null;
    };
    WebhookTestResponseDto: {
      id: string;
      status: string;
    };
    WebsiteAnalyticsConnectedAccountDto: {
      accountId: string;
      displayName: string;
      platform: "googleanalytics" | "googlesearchconsole" | "campaignmanager360";
      username: string;
    };
    WebsiteAnalyticsSelectResponseDto: {
      account: components['schemas']["WebsiteAnalyticsConnectedAccountDto"];
      redirect_url?: string;
    };
    WechatConnectResponseDto: {
      account: components['schemas']["ConnectedMessagingAccountDto"];
      ipWhitelist: string[];
      message: string;
      nextSteps: string[];
      redirectUrl?: string;
      server: components['schemas']["WechatServerDto"];
    };
    WechatCredentialsRequestDto: {
      appId: string;
      appSecret: string;
      displayName?: string;
      redirect_url?: string;
      state: string;
    };
    WechatIpWhitelistResponseDto: {
      ips: string[];
    };
    WechatServerConfigResponseDto: {
      server: components['schemas']["WechatServerDto"];
    };
    WechatServerDto: {
      encodingAESKey: string;
      encryptionMode: "safe";
      token: string;
      url: string;
    };
    WelcomeScreenDto: {
      brandName: string | null;
      logoUrl: string | null;
      showByDefault: boolean;
      theme: Record<string, unknown> | null;
    };
    WhatsAppAccountEventDto: {
      accountId: string;
      createdAt: string;
      detail: string;
      id: string;
      severity: "info" | "success" | "warning" | "critical";
      title: string;
      type: string;
    };
    WhatsAppAccountEventsResponseDto: {
      events: components['schemas']["WhatsAppAccountEventDto"][];
    };
    WhatsAppBlockMutationFailureDto: {
      errors: string[];
      input: string;
    };
    WhatsAppBlockMutationSuccessDto: {
      input: string;
      waId: string;
    };
    WhatsAppBlockStatusResponseDto: {
      blocked: boolean;
    };
    WhatsAppBlockUsersRequestDto: {
      accountId: string;
      users: string[];
    };
    WhatsAppBlockUsersResponseDto: {
      blocked: components['schemas']["WhatsAppBlockMutationSuccessDto"][];
      failed: components['schemas']["WhatsAppBlockMutationFailureDto"][];
    };
    WhatsAppBlockedUserDto: {
      waId: string;
    };
    WhatsAppBlockedUsersResponseDto: {
      blockedUsers: components['schemas']["WhatsAppBlockedUserDto"][];
      nextCursor: string | null;
    };
    WhatsAppBusinessProfileDto: {
      about: string;
      address: string;
      description: string;
      email: string;
      profilePictureUrl: string;
      vertical: string;
      websites: string[];
    };
    WhatsAppBusinessProfileResponseDto: {
      businessProfile: components['schemas']["WhatsAppBusinessProfileDto"];
      success: true;
    };
    WhatsAppCallBillingDto: {
      billableCostUSD: number;
      currency: string;
      metaCostUSD: number;
      recordingCostUSD: number;
      telnyxCostUSD: number;
      totalCostUSD: number;
    };
    WhatsAppCallDto: {
      _id: string;
      billing: components['schemas']["WhatsAppCallBillingDto"];
      direction: "inbound" | "outbound";
      durationSeconds: number;
      endReason?: "hangup" | "no_answer" | "rejected" | "error";
      endedAt?: string;
      from: string;
      recordingUrl?: string;
      startedAt: string;
      status: "ringing" | "answered" | "ended" | "failed";
      to: string;
    };
    WhatsAppCallEstimateBreakdownDto: {
      billableCostUSD: number;
      metaCostUSD: number;
      metaMinutes: number;
      recordingCostUSD: number;
      telnyxCostUSD: number;
      totalCostUSD: number;
    };
    WhatsAppCallEstimateResponseDto: {
      breakdown: components['schemas']["WhatsAppCallEstimateBreakdownDto"];
      destinationCountry: string | null;
      perMinuteUsd: number;
    };
    WhatsAppCallInitiateRequestDto: {
      accountId: string;
      action?: "send_call_permission_request";
      biz_opaque_callback_data?: string;
      bodyText?: string;
      forwardTo?: string;
      recordOverride?: boolean;
      to: string;
    };
    WhatsAppCallInitiateResponseDto: {
      callId: string;
      direction: "outbound";
      forwardTo: string | null;
      recordingEnabled: boolean;
      status: "dialing";
      success: boolean;
      telnyxCallControlId: string;
      to: string;
    };
    WhatsAppCallListResponseDto: {
      calls: components['schemas']["WhatsAppCallDto"][];
      nextCursor: string | null;
    };
    WhatsAppCallPermissionActionDto: {
      action_name: "send_call_permission_request" | "start_call";
      can_perform_action: boolean;
    };
    WhatsAppCallPermissionDto: {
      expiration_time?: number;
      status: "temporary" | "no_permission" | "permanent";
    };
    WhatsAppCallPermissionsResponseDto: {
      actions: components['schemas']["WhatsAppCallPermissionActionDto"][];
      permission: components['schemas']["WhatsAppCallPermissionDto"];
    };
    WhatsAppCallRecordingResponseDto: {
      url: string;
    };
    WhatsAppCallResponseDto: {
      call: components['schemas']["WhatsAppCallDto"];
    };
    WhatsAppCallTerminateRequestDto: {
      accountId: string;
    };
    WhatsAppCallTerminateResponseDto: {
      callId: string;
      status: "terminated";
      success: boolean;
      terminated: boolean;
    };
    WhatsAppCallerIdVerificationConfirmRequestDto: {
      code: string;
    };
    WhatsAppCallerIdVerificationConfirmResponseDto: {
      verified: boolean;
    };
    WhatsAppCallerIdVerificationStartRequestDto: {
      method?: "sms" | "call";
    };
    WhatsAppCallerIdVerificationStartResponseDto: {
      codeSent: boolean;
      method: "sms" | "call";
      verified: boolean;
    };
    WhatsAppCallingAccountConfigResponseDto: {
      callDeepLink: string | null;
      callIconCountries: string[] | null;
      callerIdMode: "business" | "platform";
      callerIdVerified: boolean;
      callingEnabled: boolean;
      forwardCallerId: "business" | "caller";
      forwardTo: string | null;
      maxCallDurationSeconds: number | null;
      phoneNumber: string;
      phoneNumberDocId: string;
      recordingEnabled: boolean;
      sipAuthPasswordConfigured: boolean;
      sipAuthUsername: string | null;
    };
    WhatsAppCallingEnableRequestDto: {
      accountId: string;
      callIconCountries?: string[];
      forwardCallerId?: "business" | "caller";
      forwardTo: string;
      maxCallDurationSeconds?: number;
      recordingEnabled?: boolean;
      sipAuthPassword?: string;
      sipAuthUsername?: string;
    };
    WhatsAppCallingEnableResponseDto: {
      callerIdMode: "business" | "platform";
      callingEnabled: boolean;
      forwardTo: string;
      sipHostname: string;
      success: boolean;
    };
    WhatsAppCallingMutationResponseDto: {
      callingEnabled?: boolean;
      success: boolean;
    };
    WhatsAppCallingNumberConfigResponseDto: {
      callDeepLink: string | null;
      callIconCountries: string[] | null;
      callerIdMode: "business" | "platform";
      callerIdVerified: boolean;
      callingEnabled: boolean;
      forwardCallerId: "business" | "caller";
      forwardTo: string | null;
      maxCallDurationSeconds: number | null;
      outboundDisabled: boolean;
      phoneNumber: string;
      recordingEnabled: boolean;
      sipAuthPasswordConfigured: boolean;
      sipAuthUsername: string | null;
    };
    WhatsAppCallingUpdateRequestDto: {
      accountId: string;
      callIconCountries?: string[] | null;
      forwardCallerId?: "business" | "caller";
      forwardTo?: string;
      maxCallDurationSeconds?: number | null;
      recordingEnabled?: boolean;
      sipAuthPassword?: string | null;
      sipAuthUsername?: string | null;
    };
    WhatsAppCatalogDto: {
      id: string;
      name: string;
    };
    WhatsAppCatalogUnlinkedDto: {
      catalogId: string;
      success: boolean;
      wabaId: string;
    };
    WhatsAppCatalogsDto: {
      catalogs: components['schemas']["WhatsAppCatalogDto"][];
      wabaId: string;
    };
    WhatsAppCommerceSettingsDto: {
      isCartEnabled: boolean;
      isCatalogVisible: boolean;
    };
    WhatsAppCommerceSettingsResponseDto: {
      settings: components['schemas']["WhatsAppCommerceSettingsDto"];
    };
    WhatsAppConnectPhoneNumberDto: {
      display_phone_number: string;
      id: string;
      messaging_limit_tier?: string;
      name_status?: string;
      quality_rating: string;
      verified_name: string;
      wabaId: string;
      wabaName: string;
    };
    WhatsAppConnectResponseDto: {
      account: components['schemas']["WhatsAppConnectedAccountDto"];
      message: string;
      redirect_url?: string;
      registrationWarning?: string;
      webhookNotice?: string;
    };
    WhatsAppConnectedAccountDto: {
      accountId: string;
      displayName: string;
      isActive: boolean;
      phoneNumber: string;
      platform: "whatsapp";
      qualityRating?: string;
      username: string;
      verifiedName?: string;
    };
    WhatsAppConnectedPhoneNumberDto: {
      accountId: string;
      connectedAt: string | null;
      displayName: string | null;
      phoneNumber: string | null;
      profileId: string | null;
    };
    WhatsAppConversationalAutomationDto: {
      commands: components['schemas']["WhatsAppSlashCommandDto"][];
      enable_welcome_message: boolean;
      prompts: string[];
    };
    WhatsAppConversationalAutomationResponseDto: {
      data: components['schemas']["WhatsAppConversationalAutomationDto"];
    };
    WhatsAppConversionEventDto: {
      conversationId: string | null;
      durationMs: number;
      eventName: "LeadSubmitted" | "Purchase" | "AddToCart" | "InitiateCheckout" | "ViewContent";
      eventsFailed: number;
      eventsReceived: number;
      timestamp: string;
      traceId: string;
    };
    WhatsAppConversionFailureDto: {
      code: string;
      eventId: string;
      eventIndex: number;
      message: string;
    };
    WhatsAppConversionsResponseDto: {
      events: components['schemas']["WhatsAppConversionEventDto"][];
    };
    WhatsAppCreatedGroupDto: {
      groupId: string;
      inviteLink?: string;
    };
    WhatsAppCredentialsConnectRequestDto: {
      accessToken: string;
      phoneNumberId: string;
      pin?: string;
      profileId: string;
      wabaId: string;
    };
    WhatsAppDatasetProvisionResponseDto: {
      created: boolean;
      datasetId: string;
    };
    WhatsAppDatasetRequestDto: {
      accountId: string;
    };
    WhatsAppDatasetResponseDto: {
      datasetId: string | null;
    };
    WhatsAppDisplayNameDto: {
      name: string;
      phoneNumber: string;
      status: "APPROVED" | "PENDING_REVIEW" | "DECLINED" | "NONE";
    };
    WhatsAppDisplayNameResponseDto: {
      displayName: components['schemas']["WhatsAppDisplayNameDto"];
      success: true;
    };
    WhatsAppEmbeddedSignupRequestDto: {
      code: string;
      expectedPhoneNumber?: string;
      isCoexistence?: boolean;
      phoneNumberId?: string;
      profileId: string;
      wabaId?: string;
    };
    WhatsAppFlowAccountDto: {
      accountId: string;
    };
    WhatsAppFlowActionPayloadDto: {
      data?: Record<string, unknown>;
      screen?: string;
    };
    WhatsAppFlowAssetDto: {
      asset_type: "FLOW_JSON";
      download_url: string;
      name: "flow.json";
    };
    WhatsAppFlowAssetsResponseDto: {
      assets: components['schemas']["WhatsAppFlowAssetDto"][];
      success: true;
    };
    WhatsAppFlowDetailsDto: {
      categories: Array<"SIGN_UP" | "SIGN_IN" | "APPOINTMENT_BOOKING" | "LEAD_GENERATION" | "CONTACT_US" | "CUSTOMER_SUPPORT" | "SURVEY" | "OTHER">;
      id: string;
      json_version?: string;
      lineageId: string;
      name: string;
      preview?: components['schemas']["WhatsAppFlowDetailsPreviewDto"];
      status: "DRAFT" | "PUBLISHED" | "DEPRECATED" | "BLOCKED" | "THROTTLED";
      validation_errors: components['schemas']["WhatsAppFlowValidationErrorDto"][];
      version: number;
    };
    WhatsAppFlowDetailsPreviewDto: {
      expires_at?: string;
      preview_url?: string;
    };
    WhatsAppFlowDetailsResponseDto: {
      flow: components['schemas']["WhatsAppFlowDetailsDto"];
      success: true;
    };
    WhatsAppFlowDto: {
      categories: Array<"SIGN_UP" | "SIGN_IN" | "APPOINTMENT_BOOKING" | "LEAD_GENERATION" | "CONTACT_US" | "CUSTOMER_SUPPORT" | "SURVEY" | "OTHER">;
      id: string;
      json_version?: string | null;
      lineageId: string;
      name: string;
      preview?: components['schemas']["WhatsAppFlowPreviewDto"] | null;
      status: "DRAFT" | "PUBLISHED" | "DEPRECATED" | "BLOCKED" | "THROTTLED";
      validation_errors: components['schemas']["WhatsAppFlowValidationErrorDto"][];
      version: number;
    };
    WhatsAppFlowHeaderDto: {
      text: string;
      type: "text";
    };
    WhatsAppFlowListResponseDto: {
      flows: components['schemas']["WhatsAppFlowDto"][];
      success: true;
    };
    WhatsAppFlowMutationResponseDto: {
      success: true;
    };
    WhatsAppFlowPreviewDto: {
      expires_at: string | null;
      preview_url: string | null;
    };
    WhatsAppFlowResponseDto: {
      flow: components['schemas']["WhatsAppFlowDto"];
      success: true;
    };
    WhatsAppFlowResponsesDto: {
      responses: components['schemas']["WhatsAppFlowSubmittedResponseDto"][];
    };
    WhatsAppFlowSubmittedResponseDto: {
      contentNotRetained?: boolean;
      conversationId: string | null;
      data: Record<string, unknown> | null;
      flowToken: string | null;
      from: string | null;
      id: string;
      raw: string | null;
      receivedAt: string;
      senderName: string | null;
    };
    WhatsAppFlowValidationErrorDto: {
      column_end?: number;
      column_start?: number;
      error?: string;
      error_type?: string;
      line_end?: number;
      line_start?: number;
      message?: string;
    };
    WhatsAppFlowVersionDto: {
      flowId: string;
      missing: boolean;
      name: string | null;
      parentFlowId: string | null;
      status: "DRAFT" | "PUBLISHED" | "DEPRECATED" | "BLOCKED" | "THROTTLED" | null;
      version: number;
    };
    WhatsAppFlowVersionsResponseDto: {
      versions: components['schemas']["WhatsAppFlowVersionDto"][];
    };
    WhatsAppFlowsEncryptionKeyDto: {
      publicKey: string | null;
      registered: boolean;
      signatureStatus: "VALID" | "MISMATCH" | null;
    };
    WhatsAppGroupCreateResponseDto: {
      group?: components['schemas']["WhatsAppCreatedGroupDto"];
      success: true;
    };
    WhatsAppGroupDetailDto: {
      createdAt: number;
      description: string;
      id: string;
      isSuspended: boolean;
      joinApprovalMode: "approval_required" | "auto_approve";
      participantCount: number;
      participants: components['schemas']["WhatsAppGroupParticipantDto"][];
      subject: string;
    };
    WhatsAppGroupDetailResponseDto: {
      group: components['schemas']["WhatsAppGroupDetailDto"];
      success: true;
    };
    WhatsAppGroupInviteLinkResponseDto: {
      inviteLink: string;
      success: true;
    };
    WhatsAppGroupJoinRequestDto: {
      timestamp: number;
      user: string;
    };
    WhatsAppGroupJoinRequestsResponseDto: {
      joinRequests: components['schemas']["WhatsAppGroupJoinRequestDto"][];
      success: true;
    };
    WhatsAppGroupListResponseDto: {
      groups: components['schemas']["WhatsAppGroupSummaryDto"][];
      paging: components['schemas']["WhatsAppGroupPagingDto"];
    };
    WhatsAppGroupMutationResponseDto: {
      message: string;
      success: true;
    };
    WhatsAppGroupPagingCursorsDto: {
      after?: string;
      before?: string;
    };
    WhatsAppGroupPagingDto: {
      cursors: components['schemas']["WhatsAppGroupPagingCursorsDto"];
    };
    WhatsAppGroupParticipantDto: {
      admin?: string;
      user: string;
    };
    WhatsAppGroupParticipantsDto: {
      phoneNumbers: string[];
    };
    WhatsAppGroupSummaryDto: {
      createdAt: string;
      id: string;
      subject: string;
    };
    WhatsAppKycAddressDto: {
      administrative_area?: string;
      business_name?: string;
      country_code?: string;
      first_name?: string;
      last_name?: string;
      locality?: string;
      postal_code?: string;
      requirementId?: string;
      street_address?: string;
    };
    WhatsAppKycBrandingDto: {
      brandColor?: string;
      companyName?: string;
      logoUrl?: string;
    };
    WhatsAppKycDocumentUploadResponseDto: {
      documentId: string;
    };
    WhatsAppKycInlineDocumentDto: {
      base64: string;
      filename: string;
      requirementId: string;
    };
    WhatsAppKycReusableDto: {
      available?: boolean;
      details?: components['schemas']["WhatsAppKycReusableSummaryDetailDto"][];
      fromPhoneNumber?: string;
      options?: components['schemas']["WhatsAppKycReusableOptionDto"][];
    };
    WhatsAppKycReusableOptionDetailDto: {
      documentId?: string;
      label?: string;
      value?: string;
    };
    WhatsAppKycReusableOptionDto: {
      details?: components['schemas']["WhatsAppKycReusableOptionDetailDto"][];
      fromPhoneNumber?: string;
      id?: string;
      instant?: boolean;
    };
    WhatsAppKycReusableSummaryDetailDto: {
      label?: string;
      value?: string;
    };
    WhatsAppKycUploadedDocumentDto: {
      documentId: string;
      requirementId: string;
    };
    WhatsAppLibraryTemplateButtonDto: {
      text: string;
      type: string;
    };
    WhatsAppLibraryTemplateDto: {
      availableLanguages: string[];
      body: string;
      body_params: string[];
      buttons: components['schemas']["WhatsAppLibraryTemplateButtonDto"][];
      category: string;
      language: string;
      name: string;
    };
    WhatsAppLibraryTemplateResponseDto: {
      template: components['schemas']["WhatsAppLibraryTemplateDto"] | null;
    };
    WhatsAppMessageResponseDto: {
      message: string;
      success: true;
    };
    WhatsAppNumberAreaOptionDto: {
      count: number;
      name: string;
      ndc: string;
    };
    WhatsAppNumberAvailabilityResponseDto: {
      addressConstraint: "geo" | "country" | "none";
      areaOptions: components['schemas']["WhatsAppNumberAreaOptionDto"][];
      areas: string[];
      available: boolean;
      country: string;
      numberType: "local" | "mobile" | "national" | "toll_free";
    };
    WhatsAppNumberCountriesResponseDto: {
      countries: components['schemas']["WhatsAppNumberCountryDto"][];
    };
    WhatsAppNumberCountryDto: {
      code: string;
      monthlyCents: number;
      needsKyc: boolean;
      outboundCallingAvailable: boolean;
      tier: 1 | 2 | 3 | 4;
    };
    WhatsAppNumberInfoResponseDto: {
      phone: components['schemas']["WhatsAppPhoneInfoDto"];
      waba: components['schemas']["WhatsAppWabaInfoDto"] | null;
    };
    WhatsAppNumberKycFieldDto: {
      audience: "business" | "individual" | null;
      description: string | null;
      example: string | null;
      kind: "text" | "date" | "address" | "file" | "action";
      label: string;
      localTo: string | null;
      requirementId: string;
    };
    WhatsAppNumberKycFormResponseDto: {
      country: string;
      fields: components['schemas']["WhatsAppNumberKycFieldDto"][];
      numberType: "local" | "mobile" | "national" | "toll_free";
      reusable: components['schemas']["WhatsAppKycReusableDto"] | null;
    };
    WhatsAppNumberKycPrimaryDto: {
      country: string;
      id: string;
      status: "pending_payment" | "pending_regulatory" | "regulatory_declined" | "provisioning" | "verifying" | "active" | "suspended" | "releasing" | "released";
    };
    WhatsAppNumberKycResultNumberDto: {
      country: string;
      id: string;
      phoneNumber: string;
      status: "pending_payment" | "pending_regulatory" | "regulatory_declined" | "provisioning" | "verifying" | "active" | "suspended" | "releasing" | "released";
    };
    WhatsAppNumberRemediationResponseDto: {
      country: string;
      declineReason: string | null;
      fields: components['schemas']["WhatsAppNumberKycFieldDto"][];
      numberType: "local" | "mobile" | "national" | "toll_free";
    };
    WhatsAppPhoneInfoDto: {
      display_phone_number: string;
      health_status: Record<string, unknown>;
      is_official_business_account: boolean;
      messaging_limit_tier: string;
      name_status: string;
      platform_type: string;
      quality_rating: string;
      status: string;
      throughput: components['schemas']["WhatsAppThroughputDto"];
      verified_name: string;
    };
    WhatsAppPhoneNumberDetailDto: {
      country: string;
      endUserFirstName: string | null;
      endUserLastName: string | null;
      id: string;
      metaPreverifiedId?: string;
      metaVerificationStatus?: string;
      onfidoVerificationUrl: string | null;
      phoneNumber: string;
      provisionedAt?: string;
      regulatoryDeclineReason: string | null;
      status: "pending_payment" | "pending_regulatory" | "regulatory_declined" | "provisioning" | "verifying" | "active" | "suspended" | "releasing" | "released";
    };
    WhatsAppPhoneNumberListItemDto: {
      _id: string;
      country: string;
      createdAt: string;
      endUserFirstName: string | null;
      endUserLastName: string | null;
      hostedByZernio: boolean;
      metaPreverifiedId?: string;
      metaVerificationStatus?: string;
      monthlyCents: number;
      onfidoVerificationUrl: string | null;
      phoneNumber: string;
      profileId: components['schemas']["WhatsAppPhoneNumberProfileReferenceDto"];
      provisionedAt?: string;
      registrantName: string | null;
      regulatoryDeclineReason: string | null;
      status: "pending_payment" | "pending_regulatory" | "regulatory_declined" | "provisioning" | "verifying" | "active" | "suspended" | "releasing" | "released";
      telnyxOrderId: string | null;
    };
    WhatsAppPhoneNumberListResponseDto: {
      phoneNumbers: components['schemas']["WhatsAppConnectPhoneNumberDto"][];
    };
    WhatsAppPhoneNumberProfileReferenceDto: {
      _id: string;
    };
    WhatsAppPhoneNumbersResponseDto: {
      connected: components['schemas']["WhatsAppConnectedPhoneNumberDto"][];
      numbers: components['schemas']["WhatsAppPhoneNumberListItemDto"][];
      sandbox: components['schemas']["WhatsAppSandboxNumberDto"] | null;
    };
    WhatsAppPhoneSelectionRequestDto: {
      phoneNumberId: string;
      profileId: string;
      redirect_url?: string;
      tempToken?: string;
      userProfile?: Record<string, unknown>;
      wabaId: string;
    };
    WhatsAppPricingAnalyticsDto: {
      accountId: string;
      currency: string | null;
      dataPoints: components['schemas']["WhatsAppPricingPointDto"][];
      end: string;
      granularity: "HALF_HOUR" | "DAILY" | "MONTHLY";
      phoneNumber: string;
      start: string;
    };
    WhatsAppPricingPointDto: {
      cost: number | null;
      country: string | null;
      end: string;
      phoneNumber: string | null;
      pricingCategory: string | null;
      pricingType: string | null;
      start: string;
      tier: string | null;
      volume: number | null;
    };
    WhatsAppProfilePhotoUrlDto: {
      accountId: string;
      url: string;
    };
    WhatsAppSandboxNumberDto: {
      accountId: string | null;
      isSandbox: boolean;
      phoneNumber: string;
      template: components['schemas']["WhatsAppSandboxTemplateDto"];
    };
    WhatsAppSandboxSessionDto: {
      activatedAt: string | null;
      createdAt: string | null;
      expiresAt: string;
      id: string;
      phoneE164: string;
      status: "pending" | "active";
    };
    WhatsAppSandboxTemplateDto: {
      language: string;
      name: string;
    };
    WhatsAppSdkConfigResponseDto: {
      appId: string;
      branding?: Record<string, unknown> | null;
      configId: string;
    };
    WhatsAppSettingsUpdatedDto: {
      success: boolean;
    };
    WhatsAppSlashCommandDto: {
      command_description: string;
      command_name: string;
    };
    WhatsAppTemplateCreateAuthenticationBodyDto: {
      add_security_recommendation?: boolean;
      type: "BODY";
    };
    WhatsAppTemplateCreateAuthenticationButtonsDto: {
      buttons: components['schemas']["WhatsAppTemplateCreateAuthenticationOtpButtonDto"][];
      type: "BUTTONS";
    };
    WhatsAppTemplateCreateAuthenticationFooterDto: {
      code_expiration_minutes: number;
      type: "FOOTER";
    };
    WhatsAppTemplateCreateAuthenticationOtpButtonDto: {
      otp_type: "COPY_CODE";
      text?: string;
      type: "OTP";
    };
    WhatsAppTemplateCreateBodyExampleDto: {
      body_text: string[][];
    };
    WhatsAppTemplateCreateHeaderExampleDto: {
      header_text: string[];
    };
    WhatsAppTemplateCreateQuickReplyButtonDto: {
      text: string;
      type: "QUICK_REPLY";
    };
    WhatsAppTemplateCreateRequestDto: {
      accountId: string;
      category: "AUTHENTICATION" | "MARKETING" | "UTILITY";
      components?: Array<components['schemas']["WhatsAppTemplateCreateTextHeaderDto"] | components['schemas']["WhatsAppTemplateCreateTextBodyDto"] | components['schemas']["WhatsAppTemplateCreateTextFooterDto"] | components['schemas']["WhatsAppTemplateCreateTextButtonsDto"] | components['schemas']["WhatsAppTemplateCreateAuthenticationBodyDto"] | components['schemas']["WhatsAppTemplateCreateAuthenticationFooterDto"] | components['schemas']["WhatsAppTemplateCreateAuthenticationButtonsDto"]>;
      language: "af" | "sq" | "ar" | "ar_EG" | "ar_AE" | "ar_LB" | "ar_MA" | "ar_QA" | "az" | "be_BY" | "bn" | "bn_IN" | "bg" | "ca" | "zh_CN" | "zh_HK" | "zh_TW" | "hr" | "cs" | "da" | "prs_AF" | "nl" | "nl_BE" | "en" | "en_GB" | "en_US" | "en_AE" | "en_AU" | "en_CA" | "en_GH" | "en_IE" | "en_IN" | "en_JM" | "en_MY" | "en_NZ" | "en_QA" | "en_SG" | "en_UG" | "en_ZA" | "et" | "fil" | "fi" | "fr" | "fr_BE" | "fr_CA" | "fr_CH" | "fr_CI" | "fr_MA" | "ka" | "de" | "de_AT" | "de_CH" | "el" | "gu" | "ha" | "he" | "hi" | "hu" | "id" | "ga" | "it" | "ja" | "kn" | "kk" | "rw_RW" | "ko" | "ky_KG" | "lo" | "lv" | "lt" | "mk" | "ms" | "ml" | "mr" | "nb" | "ps_AF" | "fa" | "pl" | "pt_BR" | "pt_PT" | "pa" | "ro" | "ru" | "sr" | "si_LK" | "sk" | "sl" | "es" | "es_AR" | "es_CL" | "es_CO" | "es_CR" | "es_DO" | "es_EC" | "es_HN" | "es_MX" | "es_PA" | "es_PE" | "es_ES" | "es_UY" | "sw" | "sv" | "ta" | "te" | "th" | "tr" | "uk" | "ur" | "uz" | "vi" | "zu";
      library_template_body_inputs?: components['schemas']["WhatsAppTemplateLibraryBodyInputsDto"];
      library_template_button_inputs?: Array<components['schemas']["WhatsAppTemplateLibraryUrlButtonInputDto"] | components['schemas']["WhatsAppTemplateLibraryPhoneButtonInputDto"] | components['schemas']["WhatsAppTemplateLibraryQuickReplyButtonInputDto"]>;
      library_template_name?: string;
      name: string;
    };
    WhatsAppTemplateCreateResultDto: {
      success: true;
      template: components['schemas']["WhatsAppTemplateCreatedDto"];
    };
    WhatsAppTemplateCreateTextBodyDto: {
      example?: components['schemas']["WhatsAppTemplateCreateBodyExampleDto"];
      text: string;
      type: "BODY";
    };
    WhatsAppTemplateCreateTextButtonsDto: {
      buttons: components['schemas']["WhatsAppTemplateCreateQuickReplyButtonDto"][];
      type: "BUTTONS";
    };
    WhatsAppTemplateCreateTextFooterDto: {
      text: string;
      type: "FOOTER";
    };
    WhatsAppTemplateCreateTextHeaderDto: {
      example?: components['schemas']["WhatsAppTemplateCreateHeaderExampleDto"];
      format: "TEXT";
      text: string;
      type: "HEADER";
    };
    WhatsAppTemplateCreatedDto: {
      category: "AUTHENTICATION" | "MARKETING" | "UTILITY";
      id: string;
      language: "af" | "sq" | "ar" | "ar_EG" | "ar_AE" | "ar_LB" | "ar_MA" | "ar_QA" | "az" | "be_BY" | "bn" | "bn_IN" | "bg" | "ca" | "zh_CN" | "zh_HK" | "zh_TW" | "hr" | "cs" | "da" | "prs_AF" | "nl" | "nl_BE" | "en" | "en_GB" | "en_US" | "en_AE" | "en_AU" | "en_CA" | "en_GH" | "en_IE" | "en_IN" | "en_JM" | "en_MY" | "en_NZ" | "en_QA" | "en_SG" | "en_UG" | "en_ZA" | "et" | "fil" | "fi" | "fr" | "fr_BE" | "fr_CA" | "fr_CH" | "fr_CI" | "fr_MA" | "ka" | "de" | "de_AT" | "de_CH" | "el" | "gu" | "ha" | "he" | "hi" | "hu" | "id" | "ga" | "it" | "ja" | "kn" | "kk" | "rw_RW" | "ko" | "ky_KG" | "lo" | "lv" | "lt" | "mk" | "ms" | "ml" | "mr" | "nb" | "ps_AF" | "fa" | "pl" | "pt_BR" | "pt_PT" | "pa" | "ro" | "ru" | "sr" | "si_LK" | "sk" | "sl" | "es" | "es_AR" | "es_CL" | "es_CO" | "es_CR" | "es_DO" | "es_EC" | "es_HN" | "es_MX" | "es_PA" | "es_PE" | "es_ES" | "es_UY" | "sw" | "sv" | "ta" | "te" | "th" | "tr" | "uk" | "ur" | "uz" | "vi" | "zu";
      name: string;
      providerReview: "pending" | "preapproved";
      status: "PENDING" | "APPROVED" | "REJECTED";
    };
    WhatsAppTemplateDeleteResultDto: {
      accepted: true;
      message: string;
      name: string;
      providerState: "pending_deletion_or_deleted";
      success: true;
      templateId: string;
    };
    WhatsAppTemplateDetailDto: {
      category: "AUTHENTICATION" | "MARKETING" | "UTILITY";
      components: Array<components['schemas']["WhatsAppTemplateCreateTextHeaderDto"] | components['schemas']["WhatsAppTemplateCreateTextBodyDto"] | components['schemas']["WhatsAppTemplateCreateTextFooterDto"] | components['schemas']["WhatsAppTemplateCreateTextButtonsDto"] | components['schemas']["WhatsAppTemplateCreateAuthenticationBodyDto"] | components['schemas']["WhatsAppTemplateCreateAuthenticationFooterDto"] | components['schemas']["WhatsAppTemplateCreateAuthenticationButtonsDto"]>;
      id: string;
      language: "af" | "sq" | "ar" | "ar_EG" | "ar_AE" | "ar_LB" | "ar_MA" | "ar_QA" | "az" | "be_BY" | "bn" | "bn_IN" | "bg" | "ca" | "zh_CN" | "zh_HK" | "zh_TW" | "hr" | "cs" | "da" | "prs_AF" | "nl" | "nl_BE" | "en" | "en_GB" | "en_US" | "en_AE" | "en_AU" | "en_CA" | "en_GH" | "en_IE" | "en_IN" | "en_JM" | "en_MY" | "en_NZ" | "en_QA" | "en_SG" | "en_UG" | "en_ZA" | "et" | "fil" | "fi" | "fr" | "fr_BE" | "fr_CA" | "fr_CH" | "fr_CI" | "fr_MA" | "ka" | "de" | "de_AT" | "de_CH" | "el" | "gu" | "ha" | "he" | "hi" | "hu" | "id" | "ga" | "it" | "ja" | "kn" | "kk" | "rw_RW" | "ko" | "ky_KG" | "lo" | "lv" | "lt" | "mk" | "ms" | "ml" | "mr" | "nb" | "ps_AF" | "fa" | "pl" | "pt_BR" | "pt_PT" | "pa" | "ro" | "ru" | "sr" | "si_LK" | "sk" | "sl" | "es" | "es_AR" | "es_CL" | "es_CO" | "es_CR" | "es_DO" | "es_EC" | "es_HN" | "es_MX" | "es_PA" | "es_PE" | "es_ES" | "es_UY" | "sw" | "sv" | "ta" | "te" | "th" | "tr" | "uk" | "ur" | "uz" | "vi" | "zu";
      name: string;
      status: "APPROVED" | "ARCHIVED" | "DELETED" | "DISABLED" | "IN_APPEAL" | "LIMIT_EXCEEDED" | "PAUSED" | "PENDING" | "PENDING_DELETION" | "REJECTED";
    };
    WhatsAppTemplateDetailResponseDto: {
      success: true;
      template: components['schemas']["WhatsAppTemplateDetailDto"];
    };
    WhatsAppTemplateDto: {
      category: "AUTHENTICATION" | "MARKETING" | "UTILITY" | string;
      components: Record<string, unknown>[];
      id: string;
      language: string;
      name: string;
      status: "APPROVED" | "ARCHIVED" | "DELETED" | "DISABLED" | "IN_APPEAL" | "LIMIT_EXCEEDED" | "PAUSED" | "PENDING" | "PENDING_DELETION" | "REJECTED";
    };
    WhatsAppTemplateLibraryBodyInputsDto: {
      add_contact_number?: boolean;
      add_learn_more_link?: boolean;
      add_security_recommendation?: boolean;
      add_track_package_link?: boolean;
      code_expiration_minutes?: number;
    };
    WhatsAppTemplateLibraryPhoneButtonInputDto: {
      phone_number: string;
      type: "PHONE_NUMBER" | "phone_number";
    };
    WhatsAppTemplateLibraryQuickReplyButtonInputDto: {
      type: "QUICK_REPLY" | "quick_reply";
    };
    WhatsAppTemplateLibraryUrlButtonInputDto: {
      type: "URL" | "url";
      url: components['schemas']["WhatsAppTemplateLibraryUrlDto"];
    };
    WhatsAppTemplateLibraryUrlDto: {
      base_url: string;
      url_suffix_example?: string;
    };
    WhatsAppTemplateListDto: {
      hasMore: boolean;
      nextCursor: string | null;
      success: true;
      templates: components['schemas']["WhatsAppTemplateDto"][];
    };
    WhatsAppTemplateUpdateAuthenticationBodyDto: {
      add_security_recommendation?: boolean;
      type: "BODY" | "body";
    };
    WhatsAppTemplateUpdateAuthenticationButtonsDto: {
      buttons: components['schemas']["WhatsAppTemplateUpdateAuthenticationOtpButtonDto"][];
      type: "BUTTONS" | "buttons";
    };
    WhatsAppTemplateUpdateAuthenticationFooterDto: {
      code_expiration_minutes: number;
      type: "FOOTER" | "footer";
    };
    WhatsAppTemplateUpdateAuthenticationOtpButtonDto: {
      otp_type: "COPY_CODE" | "copy_code";
      text?: string;
      type: "OTP" | "otp";
    };
    WhatsAppTemplateUpdateByIdRequestDto: {
      accountId: string;
      components: Array<components['schemas']["WhatsAppTemplateUpdateTextHeaderDto"] | components['schemas']["WhatsAppTemplateUpdateTextBodyDto"] | components['schemas']["WhatsAppTemplateUpdateTextFooterDto"] | components['schemas']["WhatsAppTemplateUpdateTextButtonsDto"] | components['schemas']["WhatsAppTemplateUpdateAuthenticationBodyDto"] | components['schemas']["WhatsAppTemplateUpdateAuthenticationFooterDto"] | components['schemas']["WhatsAppTemplateUpdateAuthenticationButtonsDto"]>;
    };
    WhatsAppTemplateUpdateQuickReplyButtonDto: {
      text: string;
      type: "QUICK_REPLY" | "quick_reply";
    };
    WhatsAppTemplateUpdateRequestDto: {
      accountId: string;
      category: "AUTHENTICATION" | "MARKETING" | "UTILITY";
      components: Array<components['schemas']["WhatsAppTemplateUpdateTextHeaderDto"] | components['schemas']["WhatsAppTemplateUpdateTextBodyDto"] | components['schemas']["WhatsAppTemplateUpdateTextFooterDto"] | components['schemas']["WhatsAppTemplateUpdateTextButtonsDto"] | components['schemas']["WhatsAppTemplateUpdateAuthenticationBodyDto"] | components['schemas']["WhatsAppTemplateUpdateAuthenticationFooterDto"] | components['schemas']["WhatsAppTemplateUpdateAuthenticationButtonsDto"]>;
      language: "af" | "sq" | "ar" | "ar_EG" | "ar_AE" | "ar_LB" | "ar_MA" | "ar_QA" | "az" | "be_BY" | "bn" | "bn_IN" | "bg" | "ca" | "zh_CN" | "zh_HK" | "zh_TW" | "hr" | "cs" | "da" | "prs_AF" | "nl" | "nl_BE" | "en" | "en_GB" | "en_US" | "en_AE" | "en_AU" | "en_CA" | "en_GH" | "en_IE" | "en_IN" | "en_JM" | "en_MY" | "en_NZ" | "en_QA" | "en_SG" | "en_UG" | "en_ZA" | "et" | "fil" | "fi" | "fr" | "fr_BE" | "fr_CA" | "fr_CH" | "fr_CI" | "fr_MA" | "ka" | "de" | "de_AT" | "de_CH" | "el" | "gu" | "ha" | "he" | "hi" | "hu" | "id" | "ga" | "it" | "ja" | "kn" | "kk" | "rw_RW" | "ko" | "ky_KG" | "lo" | "lv" | "lt" | "mk" | "ms" | "ml" | "mr" | "nb" | "ps_AF" | "fa" | "pl" | "pt_BR" | "pt_PT" | "pa" | "ro" | "ru" | "sr" | "si_LK" | "sk" | "sl" | "es" | "es_AR" | "es_CL" | "es_CO" | "es_CR" | "es_DO" | "es_EC" | "es_HN" | "es_MX" | "es_PA" | "es_PE" | "es_ES" | "es_UY" | "sw" | "sv" | "ta" | "te" | "th" | "tr" | "uk" | "ur" | "uz" | "vi" | "zu";
      templateId: string;
    };
    WhatsAppTemplateUpdateResultDto: {
      success: true;
      template: components['schemas']["WhatsAppTemplateUpdatedDto"];
    };
    WhatsAppTemplateUpdateTextBodyDto: {
      example?: components['schemas']["WhatsAppTemplateCreateBodyExampleDto"];
      text: string;
      type: "BODY" | "body";
    };
    WhatsAppTemplateUpdateTextButtonsDto: {
      buttons: components['schemas']["WhatsAppTemplateUpdateQuickReplyButtonDto"][];
      type: "BUTTONS" | "buttons";
    };
    WhatsAppTemplateUpdateTextFooterDto: {
      text: string;
      type: "FOOTER" | "footer";
    };
    WhatsAppTemplateUpdateTextHeaderDto: {
      example?: components['schemas']["WhatsAppTemplateCreateHeaderExampleDto"];
      format: "TEXT" | "text";
      text: string;
      type: "HEADER" | "header";
    };
    WhatsAppTemplateUpdatedDto: {
      accepted: true;
      category: "AUTHENTICATION" | "MARKETING" | "UTILITY";
      id: string;
      language: "af" | "sq" | "ar" | "ar_EG" | "ar_AE" | "ar_LB" | "ar_MA" | "ar_QA" | "az" | "be_BY" | "bn" | "bn_IN" | "bg" | "ca" | "zh_CN" | "zh_HK" | "zh_TW" | "hr" | "cs" | "da" | "prs_AF" | "nl" | "nl_BE" | "en" | "en_GB" | "en_US" | "en_AE" | "en_AU" | "en_CA" | "en_GH" | "en_IE" | "en_IN" | "en_JM" | "en_MY" | "en_NZ" | "en_QA" | "en_SG" | "en_UG" | "en_ZA" | "et" | "fil" | "fi" | "fr" | "fr_BE" | "fr_CA" | "fr_CH" | "fr_CI" | "fr_MA" | "ka" | "de" | "de_AT" | "de_CH" | "el" | "gu" | "ha" | "he" | "hi" | "hu" | "id" | "ga" | "it" | "ja" | "kn" | "kk" | "rw_RW" | "ko" | "ky_KG" | "lo" | "lv" | "lt" | "mk" | "ms" | "ml" | "mr" | "nb" | "ps_AF" | "fa" | "pl" | "pt_BR" | "pt_PT" | "pa" | "ro" | "ru" | "sr" | "si_LK" | "sk" | "sl" | "es" | "es_AR" | "es_CL" | "es_CO" | "es_CR" | "es_DO" | "es_EC" | "es_HN" | "es_MX" | "es_PA" | "es_PE" | "es_ES" | "es_UY" | "sw" | "sv" | "ta" | "te" | "th" | "tr" | "uk" | "ur" | "uz" | "vi" | "zu";
      name: string;
      outcome: "accepted" | "already_current" | "reconciled";
      providerReview: "status-webhook-or-read-required";
      status?: "APPROVED" | "ARCHIVED" | "DELETED" | "DISABLED" | "IN_APPEAL" | "LIMIT_EXCEEDED" | "PAUSED" | "PENDING" | "PENDING_DELETION" | "REJECTED";
    };
    WhatsAppThroughputDto: {
      level: string;
    };
    WhatsAppUnblockUsersResponseDto: {
      failed: components['schemas']["WhatsAppBlockMutationFailureDto"][];
      unblocked: components['schemas']["WhatsAppBlockMutationSuccessDto"][];
    };
    WhatsAppUsernameResponseDto: {
      status: "approved" | "reserved" | "none";
      success: true;
      username: string | null;
    };
    WhatsAppUsernameSuggestionsResponseDto: {
      success: true;
      suggestions: string[];
    };
    WhatsAppWabaInfoDto: {
      business_verification_status: string;
      health_status: Record<string, unknown>;
      name: string;
      timezone_id: string;
    };
    WhopConnectResponseDto: {
      accountId: string;
      accountName: string;
      redirectUrl?: string;
      salesWebhookRegistered: boolean;
      whopAccountId: string;
    };
    WhopCredentialsRequestDto: {
      apiKey: string;
      profileId: string;
      redirect_url?: string;
      state?: string;
    };
    WooCommerceConnectResponseDto: {
      account: components['schemas']["WooCommerceConnectedAccountDto"];
    };
    WooCommerceConnectedAccountDto: {
      displayName: string;
      id: string;
      platform: "woocommerce";
      platformAccountId: string;
      profileId: string;
      status: "active";
      username: string | null;
    };
    WooCommerceCredentialsRequestDto: {
      consumerKey: string;
      consumerSecret: string;
      profileId: string;
      storeUrl: string;
    };
    WordPressApplicationPasswordConnectDto: {
      applicationPassword: string;
      profileId: string;
      reconnectAccountId?: string;
      siteUrl: string;
      username: string;
    };
    WorkflowDeleteResponseDto: {
      message: string;
      success: true;
    };
    WorkflowDetailDto: {
      accountId: string;
      createdAt: string;
      currentVersion: number | null;
      description: string | null;
      edges: components['schemas']["WorkflowEdgeDto"][];
      entryNodeId: string | null;
      id: string;
      name: string;
      nodeCount: number;
      nodes: components['schemas']["WorkflowNodeDto"][];
      platform: string;
      profileId: string;
      status: "draft" | "active" | "paused";
      updatedAt: string;
    };
    WorkflowDto: {
      accountId: string;
      createdAt: string;
      currentVersion: number | null;
      description: string | null;
      id: string;
      name: string;
      nodeCount: number;
      platform: string;
      profileId: string;
      status: "draft" | "active" | "paused";
      updatedAt: string;
    };
    WorkflowEdgeDto: {
      from: string;
      sourceHandle?: string | null;
      to: string;
    };
    WorkflowExecutionDto: {
      conversationId: string | null;
      createdAt: string;
      currentNodeId: string | null;
      finishedAt: string | null;
      id: string;
      status: "running" | "waiting" | "completed" | "exited" | "failed";
      text: string | null;
      to: string | null;
      updatedAt: string;
      variables: Record<string, unknown>;
      workflowId: string;
      workflowVersion: number;
    };
    WorkflowExecutionEventDto: {
      createdAt: string;
      data: Record<string, unknown> | null;
      id: string;
      nodeId: string | null;
      seq: number;
      type: string;
    };
    WorkflowExecutionEventListResponseDto: {
      events: components['schemas']["WorkflowExecutionEventDto"][];
      pagination: components['schemas']["WorkflowPaginationDto"];
      success: true;
    };
    WorkflowExecutionListResponseDto: {
      executions: components['schemas']["WorkflowExecutionDto"][];
      pagination: components['schemas']["WorkflowPaginationDto"];
      success: true;
    };
    WorkflowExecutionResponseDto: {
      execution: components['schemas']["WorkflowExecutionDto"];
      success: true;
    };
    WorkflowListResponseDto: {
      pagination: components['schemas']["WorkflowPaginationDto"];
      success: true;
      workflows: components['schemas']["WorkflowDto"][];
    };
    WorkflowNodeDto: {
      config?: Record<string, unknown>;
      id: string;
      text?: string;
      type: string;
    };
    WorkflowPaginationDto: {
      hasMore: boolean;
      limit: number;
      skip: number;
      total: number;
    };
    WorkflowResponseDto: {
      success: true;
      workflow: components['schemas']["WorkflowDetailDto"];
    };
    WorkflowRunStartedDto: {
      executionId: string;
    };
    WorkflowVersionDto: {
      createdAt: string;
      edges: components['schemas']["WorkflowEdgeDto"][];
      entryNodeId: string;
      nodes: components['schemas']["WorkflowNodeDto"][];
      restoredFromVersion: number | null;
      version: number;
    };
    WorkflowVersionListResponseDto: {
      pagination: components['schemas']["WorkflowPaginationDto"];
      success: true;
      versions: components['schemas']["WorkflowVersionSummaryDto"][];
    };
    WorkflowVersionResponseDto: {
      success: true;
      version: components['schemas']["WorkflowVersionDto"];
    };
    WorkflowVersionSummaryDto: {
      createdAt: string;
      entryNodeId: string;
      isCurrent: boolean;
      nodeCount: number;
      restoredFromVersion: number | null;
      version: number;
    };
    WorkspaceDto: {
      deletionScheduledAt: string | null;
      id: string;
      name: string;
      personal: boolean;
      role: "owner" | "admin" | "billing_admin" | "member" | "viewer";
    };
    WorkspacePaginationDto: {
      hasMore: boolean;
      limit: number;
      skip: number;
      total: number;
    };
    WorkspaceResponseDto: {
      workspace: components['schemas']["WorkspaceDto"];
    };
    WorkspaceUserDto: {
      _id?: string;
      email?: string;
      isRoot?: boolean;
      name?: string;
      profileAccess?: string[];
      role?: string;
    };
    XPricingDto: {
      currency: "USD";
      microsPerUnit: number;
      platform: "twitter";
      rule: components['schemas']["XPricingRuleDto"];
      tariffs: components['schemas']["XPricingTariffDto"][];
    };
    XPricingExampleDto: {
      content: string;
      tariff: string;
    };
    XPricingRuleDto: {
      appliesTo: string;
      detector: "broad" | "exact";
      examples: components['schemas']["XPricingExampleDto"][];
    };
    XPricingTariffDto: {
      tariff: string;
      unitCostMicros: number;
      unitCostUsd: string;
    };
    YoutubeAnalyticsScopeMissingResponseDto: {
      code: "youtube_analytics_scope_missing";
      error: string;
      scopeStatus: components['schemas']["YoutubeAnalyticsScopeStatusDto"];
      success: false;
    };
    YoutubeAnalyticsScopeStatusDto: {
      hasAnalyticsScope: false;
      reauthorizeUrl?: string;
      requiresReauthorization: true;
    };
    YoutubeAudienceDateRangeDto: {
      endDate: string;
      startDate: string;
    };
    YoutubeAudienceScopeStatusDto: {
      hasAnalyticsScope: true;
    };
    YoutubeCaptionCueDto: {
      end: number;
      start: number;
      text: string;
    };
    YoutubeCaptionSource: "cache" | "youtube";
    YoutubeCaptionTrackDto: {
      language: string;
      name: string;
      trackId: string;
      trackKind: components['schemas']["YoutubeCaptionTrackKind"];
    };
    YoutubeCaptionTrackKind: "asr" | "standard";
    YoutubeCaptionsResponseDto: {
      accountId: string;
      availableTracks: components['schemas']["YoutubeCaptionTrackDto"][];
      cues?: components['schemas']["YoutubeCaptionCueDto"][];
      fetchedAt: string;
      language: string;
      source: components['schemas']["YoutubeCaptionSource"];
      srt?: string;
      text: string;
      trackId: string;
      trackKind: components['schemas']["YoutubeCaptionTrackKind"];
      videoId: string;
    };
    YoutubeChannelInsightUnavailableMetricDto: {
      message: string;
      metric: "views" | "estimatedMinutesWatched" | "averageViewDuration" | "subscribersGained" | "subscribersLost" | "followers_gained" | "followers_lost";
      reason: "not_enrolled" | "permission_missing" | "unsupported_metric" | "no_data" | "unreadable_value" | "mixed_currency" | "upstream_error";
    };
    YoutubeChannelInsightsDateRangeDto: {
      since: string;
      until: string;
    };
    YoutubeChannelInsightsResponseDto: {
      accountId: string;
      breakdown?: string;
      dataDelay: string;
      dateRange: components['schemas']["YoutubeChannelInsightsDateRangeDto"];
      metricType: "time_series" | "total_value";
      metrics: Record<string, {
        breakdowns?: {
          dimension?: string;
          value?: number;
        }[];
        currency?: string | null;
        total: number;
        unit?: "micro_amount" | "unspecified";
        values?: {
          date: string;
          value: number;
        }[];
      }>;
      platform: "youtube";
      success: true;
      unavailableMetrics?: components['schemas']["YoutubeChannelInsightUnavailableMetricDto"][];
    };
    YoutubeCommentAuthorDto: {
      id?: string;
      isOwner: boolean;
      name: string;
      picture: string | null;
      username?: string;
      verifiedType: "blue" | "government" | "business" | "none" | null;
    };
    YoutubeCommentDeleteDataDto: {
      message: "Comment is absent.";
    };
    YoutubeCommentDeleteResponseDto: {
      data: components['schemas']["YoutubeCommentDeleteDataDto"];
      success: true;
    };
    YoutubeCommentMetaDto: {
      accountId: string;
      adComments?: components['schemas']["YoutubeInboxAdCommentsDto"] | null;
      lastUpdated: string;
      platform: "youtube";
      postId: string;
      subreddit: string | null;
    };
    YoutubeCommentModerationRequestDto: {
      accountId: string;
      banAuthor?: boolean;
      moderationStatus: "published" | "rejected" | "heldForReview";
      platform: "youtube";
    };
    YoutubeCommentModerationResponseDto: {
      success: true;
    };
    YoutubeCommentPaginationDto: {
      cursor: string | null;
      hasMore: boolean;
    };
    YoutubeCommentReplyDataDto: {
      cid: string | null;
      commentId: string;
      isReply: boolean;
    };
    YoutubeCommentReplyInputDto: {
      accountId: string;
      commentId?: string;
      message: string;
    };
    YoutubeCommentReplyResponseDto: {
      data: components['schemas']["YoutubeCommentReplyDataDto"];
      success: true;
    };
    YoutubeDailyViewDto: {
      averageViewDuration: number;
      averageViewPercentage: number;
      comments: number;
      date: string;
      estimatedMinutesWatched: number;
      likes: number;
      shares: number;
      subscribersGained: number;
      subscribersLost: number;
      views: number;
    };
    YoutubeDailyViewsDateRangeDto: {
      endDate: string;
      startDate: string;
    };
    YoutubeDailyViewsResponseDto: {
      dailyViews: components['schemas']["YoutubeDailyViewDto"][];
      dateRange: components['schemas']["YoutubeDailyViewsDateRangeDto"];
      durationSeconds: number | null;
      lastSyncedAt: string | null;
      provisionalSince?: string;
      scopeStatus: components['schemas']["YoutubeDailyViewsScopeStatusDto"];
      success: true;
      totalViews: number;
      videoId: string;
    };
    YoutubeDailyViewsScopeStatusDto: {
      hasAnalyticsScope: true;
    };
    YoutubeDefaultPlaylistResultDto: {
      success: true;
    };
    YoutubeDemographicsResponseDto: {
      accountId: string;
      dateRange: components['schemas']["YoutubeAudienceDateRangeDto"];
      demographics: Record<string, {
        dimension?: string;
        value?: number;
      }[]>;
      note: "Age/gender values are viewer percentages (0-100). Country values are view counts. Data based on signed-in viewers only, with 2-3 day delay.";
      platform: "youtube";
      provisionalSince?: string;
      publishedAt?: string | null;
      success: true;
      title?: string | null;
      videoId?: string;
    };
    YoutubeInboxAdCommentsDto: {
      adCommentsUrl?: string;
      adId?: string;
    };
    YoutubeInboxCommentDto: {
      canDelete: boolean;
      canHide: boolean;
      canLike: boolean;
      canReply: boolean;
      cid: string | null;
      createdTime: string;
      from: components['schemas']["YoutubeCommentAuthorDto"];
      id: string;
      isHidden: boolean;
      isLiked: boolean;
      likeCount: number;
      likeUri: string | null;
      message: string;
      parentId: string | null;
      platform: "youtube";
      replies: Record<string, unknown>[];
      replyCount: number;
      rootCid: string | null;
      rootUri: string | null;
      url: string | null;
    };
    YoutubeInboxCommentsResponseDto: {
      comments: components['schemas']["YoutubeInboxCommentDto"][];
      meta: components['schemas']["YoutubeCommentMetaDto"];
      pagination: components['schemas']["YoutubeCommentPaginationDto"];
      post?: components['schemas']["YoutubeInboxRedditPostDto"] | null;
      status: "success";
    };
    YoutubeInboxRedditPostDto: {
      author?: string;
      createdUtc?: number;
      flairText?: string | null;
      fullname?: string;
      id?: string;
      isGallery?: boolean;
      numComments?: number;
      over18?: boolean;
      permalink?: string;
      score?: number;
      selftext?: string;
      stickied?: boolean;
      subreddit?: string;
      title?: string;
      url?: string;
    };
    YoutubePlaylistCreatedDto: {
      playlist: components['schemas']["YoutubePlaylistDto"];
    };
    YoutubePlaylistDto: {
      description: string;
      id: string;
      itemCount: number;
      privacy: components['schemas']["YoutubePlaylistPrivacy"];
      thumbnailUrl?: string;
      title: string;
    };
    YoutubePlaylistPrivacy: "public" | "private" | "unlisted";
    YoutubePlaylistsResponseDto: {
      defaultPlaylistId: string | null;
      playlists: components['schemas']["YoutubePlaylistDto"][];
    };
    YoutubeSubtitleTrackDto: {
      content: string;
      isDraft?: boolean;
      language: string;
      name?: string;
    };
    YoutubeSubtitleUploadResultDto: {
      captionId: string | null;
      error?: string;
      language: string;
      name: string;
      status: "uploaded" | "failed";
    };
    YoutubeVideoMetadataUpdateDto: {
      accountId?: string;
      categoryId?: string;
      containsSyntheticMedia?: boolean;
      description?: string;
      madeForKids?: boolean;
      platform: "youtube";
      playlistId?: string;
      privacyStatus?: "private" | "public" | "unlisted";
      subtitles?: components['schemas']["YoutubeSubtitleTrackDto"][];
      tags?: string[];
      thumbnailUrl?: string;
      title?: string;
      videoId?: string;
    };
    YoutubeVideoMetadataUpdateResponseDto: {
      message: string;
      subtitleResults?: components['schemas']["YoutubeSubtitleUploadResultDto"][];
      success: true;
      updatedFields: Array<"title" | "description" | "tags" | "categoryId" | "privacyStatus" | "thumbnailUrl" | "madeForKids" | "containsSyntheticMedia" | "playlistId" | "subtitles">;
      videoId: string;
    };
    YoutubeVideoRetentionPointDto: {
      audienceWatchRatio: number;
      elapsedVideoTimeRatio: number;
      relativeRetentionPerformance: number;
      startedWatching: number;
      stoppedWatching: number;
      totalSegmentImpressions: number;
    };
    YoutubeVideoRetentionResponseDto: {
      accountId: string;
      dateRange: components['schemas']["YoutubeAudienceDateRangeDto"];
      durationSeconds: number | null;
      note?: string;
      provisionalSince?: string;
      publishedAt: string | null;
      retentionCurve: components['schemas']["YoutubeVideoRetentionPointDto"][];
      scopeStatus: components['schemas']["YoutubeAudienceScopeStatusDto"];
      success: true;
      title: string | null;
      videoId: string;
    };
    ZernioAccountGroupProjectionDto: {
      _id?: string;
      accountIds?: string[];
      createdBy?: string;
      name?: string;
      profileId?: string;
    };
    ZernioApiKeyProfileProjectionDto: {
      _id?: string;
      color?: string;
      name?: string;
    };
    ZernioApiKeyProjectionDto: {
      createdAt?: string;
      disabledResourceGroups?: Array<"publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks" | "commerce" | "creator_campaigns" | "money" | "calendar" | "files">;
      expiresAt?: string | null;
      id?: string;
      key?: string;
      keyPreview?: string;
      name?: string;
      permission?: "read-write" | "read";
      profileIds?: components['schemas']["ZernioApiKeyProfileProjectionDto"][];
      scope?: "full" | "profiles";
    };
    ZernioGoogleBusinessAttributeDto: {
      name: string;
      repeatedEnumValue?: components['schemas']["ZernioGoogleBusinessRepeatedEnumValueDto"];
      uriValues?: components['schemas']["ZernioGoogleBusinessUriAttributeValueDto"][];
      valueType: "ATTRIBUTE_VALUE_TYPE_UNSPECIFIED" | "BOOL" | "ENUM" | "URL" | "REPEATED_ENUM";
      values: Array<string | number | boolean | null>;
    };
    ZernioGoogleBusinessAttributeMetadataDto: {
      deprecated: boolean;
      displayName: string;
      groupDisplayName: string;
      parent: string;
      repeatable: boolean;
      valueMetadata: components['schemas']["ZernioGoogleBusinessAttributeValueMetadataDto"][];
      valueType: "ATTRIBUTE_VALUE_TYPE_UNSPECIFIED" | "BOOL" | "ENUM" | "URL" | "REPEATED_ENUM";
    };
    ZernioGoogleBusinessAttributeMetadataResponseDto: {
      accountId: string;
      attributeMetadata: components['schemas']["ZernioGoogleBusinessAttributeMetadataDto"][];
      locationId?: string;
      nextPageToken?: string;
      success: true;
    };
    ZernioGoogleBusinessAttributeUpdateInputDto: {
      name: string;
      repeatedEnumValue?: components['schemas']["ZernioGoogleBusinessRepeatedEnumValueDto"];
      uriValues?: components['schemas']["ZernioGoogleBusinessUriAttributeValueDto"][];
      valueType?: "ATTRIBUTE_VALUE_TYPE_UNSPECIFIED" | "BOOL" | "ENUM" | "URL" | "REPEATED_ENUM";
      values?: Array<string | number | boolean | null>;
    };
    ZernioGoogleBusinessAttributeValueMetadataDto: {
      displayName: string;
      value: string | number | boolean;
    };
    ZernioGoogleBusinessAttributesResponseDto: {
      accountId: string;
      attributes: components['schemas']["ZernioGoogleBusinessAttributeDto"][];
      locationId: string;
      success: true;
    };
    ZernioGoogleBusinessAttributesUpdateInputDto: {
      attributeMask: string;
      attributes: components['schemas']["ZernioGoogleBusinessAttributeUpdateInputDto"][];
    };
    ZernioGoogleBusinessBatchReviewDto: {
      comment: string | null;
      createTime: string;
      name: string;
      reviewId: string;
      reviewMediaItems: components['schemas']["ZernioGoogleBusinessReviewMediaItemDto"][];
      reviewReply: components['schemas']["ZernioGoogleBusinessReviewReplyDto"] | null;
      reviewer: components['schemas']["ZernioGoogleBusinessReviewerDto"];
      starRating: "STAR_RATING_UNSPECIFIED" | "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE";
      updateTime: string;
    };
    ZernioGoogleBusinessDateRangeDto: {
      endDate: string;
      startDate: string;
    };
    ZernioGoogleBusinessLocationReviewDto: {
      name: string;
      review: components['schemas']["ZernioGoogleBusinessBatchReviewDto"];
    };
    ZernioGoogleBusinessMediaCreateInputDto: {
      category?: "CATEGORY_UNSPECIFIED" | "COVER" | "PROFILE" | "LOGO" | "EXTERIOR" | "INTERIOR" | "PRODUCT" | "FOOD_AND_DRINK" | "MENU" | "COMMON_AREA" | "ROOMS" | "TEAMS" | "AT_WORK" | "ADDITIONAL";
      description?: string;
      mediaFormat?: "PHOTO" | "VIDEO";
      sourceUrl: string;
    };
    ZernioGoogleBusinessMediaCreateResponseDto: {
      googleUrl?: string;
      mediaFormat: "PHOTO" | "VIDEO";
      name: string;
      success: true;
    };
    ZernioGoogleBusinessMediaDeleteResponseDto: {
      deleted: true;
      mediaId: string;
      success: true;
    };
    ZernioGoogleBusinessMediaItemDto: {
      createTime?: string;
      description?: string;
      googleUrl?: string;
      locationAssociation?: components['schemas']["ZernioGoogleBusinessMediaLocationAssociationDto"];
      mediaFormat: "PHOTO" | "VIDEO";
      name: string;
      sourceUrl?: string;
      thumbnailUrl?: string;
    };
    ZernioGoogleBusinessMediaListResponseDto: {
      accountId: string;
      locationId: string;
      mediaItems: components['schemas']["ZernioGoogleBusinessMediaItemDto"][];
      nextPageToken?: string;
      success: true;
      totalMediaItemsCount: number;
    };
    ZernioGoogleBusinessMediaLocationAssociationDto: {
      category: "CATEGORY_UNSPECIFIED" | "COVER" | "PROFILE" | "LOGO" | "EXTERIOR" | "INTERIOR" | "PRODUCT" | "FOOD_AND_DRINK" | "MENU" | "COMMON_AREA" | "ROOMS" | "TEAMS" | "AT_WORK" | "ADDITIONAL";
    };
    ZernioGoogleBusinessMonthRangeDto: {
      endMonth: string;
      startMonth: string;
    };
    ZernioGoogleBusinessPerformanceMetricDto: {
      total: number;
      values: components['schemas']["ZernioGoogleBusinessPerformancePointDto"][];
    };
    ZernioGoogleBusinessPerformancePointDto: {
      date: string;
      value: number;
    };
    ZernioGoogleBusinessPerformanceResponseDto: {
      accountId: string;
      dataDelay: "Data may be delayed 2-3 days";
      dateRange: components['schemas']["ZernioGoogleBusinessDateRangeDto"];
      metrics: Record<string, components['schemas']["ZernioGoogleBusinessPerformanceMetricDto"]>;
      platform: "googlebusiness";
      success: true;
    };
    ZernioGoogleBusinessPlaceActionCreateInputDto: {
      placeActionType: "APPOINTMENT" | "ONLINE_APPOINTMENT" | "DINING_RESERVATION" | "FOOD_ORDERING" | "FOOD_DELIVERY" | "FOOD_TAKEOUT" | "SHOP_ONLINE";
      uri: string;
    };
    ZernioGoogleBusinessPlaceActionDeleteResponseDto: {
      deleted: true;
      name: string;
      success: true;
    };
    ZernioGoogleBusinessPlaceActionDto: {
      createTime?: string;
      name: string;
      placeActionType: "APPOINTMENT" | "ONLINE_APPOINTMENT" | "DINING_RESERVATION" | "FOOD_ORDERING" | "FOOD_DELIVERY" | "FOOD_TAKEOUT" | "SHOP_ONLINE";
      updateTime?: string;
      uri: string;
    };
    ZernioGoogleBusinessPlaceActionListResponseDto: {
      accountId: string;
      locationId: string;
      nextPageToken?: string;
      placeActionLinks: components['schemas']["ZernioGoogleBusinessPlaceActionDto"][];
      success: true;
    };
    ZernioGoogleBusinessPlaceActionMutationResponseDto: {
      name: string;
      placeActionType: "APPOINTMENT" | "ONLINE_APPOINTMENT" | "DINING_RESERVATION" | "FOOD_ORDERING" | "FOOD_DELIVERY" | "FOOD_TAKEOUT" | "SHOP_ONLINE";
      success: true;
      uri: string;
    };
    ZernioGoogleBusinessPlaceActionUpdateInputDto: {
      name: string;
      placeActionType?: "APPOINTMENT" | "ONLINE_APPOINTMENT" | "DINING_RESERVATION" | "FOOD_ORDERING" | "FOOD_DELIVERY" | "FOOD_TAKEOUT" | "SHOP_ONLINE";
      uri?: string;
    };
    ZernioGoogleBusinessPublicReviewReplyDto: {
      comment: string;
      updateTime?: string;
    };
    ZernioGoogleBusinessPublicReviewerDto: {
      displayName?: string;
      isAnonymous: boolean;
      profilePhotoUrl: string | null;
    };
    ZernioGoogleBusinessRepeatedEnumValueDto: {
      setValues?: string[];
      unsetValues?: string[];
    };
    ZernioGoogleBusinessReviewBatchInputDto: {
      locationNames: string[];
      orderBy?: "updateTime desc" | "rating" | "rating desc";
      pageSize?: number;
      pageToken?: string;
    };
    ZernioGoogleBusinessReviewBatchResponseDto: {
      accountId: string;
      locationReviews: components['schemas']["ZernioGoogleBusinessLocationReviewDto"][];
      nextPageToken?: string;
      success: true;
    };
    ZernioGoogleBusinessReviewDto: {
      comment?: string;
      createTime: string;
      id: string;
      name: string;
      photoCount: number;
      photos: components['schemas']["ZernioGoogleBusinessReviewPhotoDto"][];
      rating: number;
      reviewReply: components['schemas']["ZernioGoogleBusinessPublicReviewReplyDto"] | null;
      reviewer: components['schemas']["ZernioGoogleBusinessPublicReviewerDto"];
      starRating: "ONE" | "TWO" | "THREE" | "FOUR" | "FIVE";
      updateTime: string;
    };
    ZernioGoogleBusinessReviewMediaItemDto: {
      thumbnailLabel: string | null;
      thumbnailUrl: string;
      videoUrl: string | null;
    };
    ZernioGoogleBusinessReviewPhotoDto: {
      url: string;
    };
    ZernioGoogleBusinessReviewReplyDeleteResponseDto: {
      message: "Reply deleted successfully";
      platform: "googlebusiness";
      success: true;
    };
    ZernioGoogleBusinessReviewReplyDto: {
      comment: string;
      updateTime: string | null;
    };
    ZernioGoogleBusinessReviewReplyInputDto: {
      comment: string;
    };
    ZernioGoogleBusinessReviewReplyResponseDto: {
      platform: "googlebusiness";
      reviewId: string;
      success: true;
    };
    ZernioGoogleBusinessReviewResponseDto: {
      accountId: string;
      locationId: string;
      review: components['schemas']["ZernioGoogleBusinessReviewDto"];
      success: true;
    };
    ZernioGoogleBusinessReviewerDto: {
      displayName: string | null;
      isAnonymous: boolean;
      profilePhotoUrl: string | null;
    };
    ZernioGoogleBusinessReviewsResponseDto: {
      accountId: string;
      averageRating: number;
      locationId: string;
      nextPageToken: string | null;
      reviews: components['schemas']["ZernioGoogleBusinessReviewDto"][];
      success: true;
      totalReviewCount: number;
    };
    ZernioGoogleBusinessSearchKeywordDto: {
      impressions: number;
      keyword: string;
    };
    ZernioGoogleBusinessSearchKeywordsResponseDto: {
      accountId: string;
      keywords: components['schemas']["ZernioGoogleBusinessSearchKeywordDto"][];
      monthRange: components['schemas']["ZernioGoogleBusinessMonthRangeDto"];
      note: "Keywords below a minimum impression threshold are excluded by Google";
      platform: "googlebusiness";
      success: true;
    };
    ZernioGoogleBusinessServicesResponseDto: {
      accountId: string;
      locationId: string;
      services: components['schemas']["GoogleBusinessLocationServiceItemDto"][];
      success: true;
    };
    ZernioGoogleBusinessServicesUpdateInputDto: {
      serviceItems: components['schemas']["GoogleBusinessLocationServiceItemDto"][];
    };
    ZernioGoogleBusinessServicesUpdateResponseDto: {
      services: components['schemas']["GoogleBusinessLocationServiceItemDto"][];
      success: true;
    };
    ZernioGoogleBusinessUriAttributeValueDto: {
      uri: string;
    };
    ZernioProfileProjectionDto: {
      _id?: string;
      color?: string;
      contentRetention?: "standard" | "none";
      createdAt?: string;
      description?: string;
      effectiveContentRetention?: "standard" | "none";
      isDefault?: boolean;
      isOverLimit?: boolean;
      name?: string;
      userId?: string;
    };
    ZohoCrmCredentialsRequestDto: {
      clientId: string;
      clientSecret: string;
      profileId: string;
      refreshToken: string;
      region?: string;
    };
    ZumpoErrorDto: {
      accepted?: string[];
      code: string;
      details?: Record<string, unknown>;
      docUrl: string;
      error: string;
      param?: string;
      platform?: "instagram" | "facebook" | "threads" | "whatsapp" | "twitter" | "linkedin" | "youtube" | "tiktok" | "pinterest" | "reddit" | "bluesky" | "telegram" | "discord" | "slack" | "googlebusiness" | "snapchat" | "mastodon" | "shopify" | "google" | "openai" | "klaviyo" | "attentive" | "mailchimp" | "impact" | "awin" | "stripe" | "paddle" | "whopads" | "chargebee" | "hubspot" | "salesforce" | "gohighlevel" | "pipedrive" | "zohocrm" | "kommo" | "bitrix24" | "googleanalytics" | "googlesearchconsole" | "taboola" | "outbrain" | "tradedesk" | "wordpress" | "wix" | "webflow" | "line" | "wechat" | "viber" | "campaignmanager360" | "imessage" | "amazon" | "microsoft" | "imap" | "customendpoint" | "spotify" | "quora" | "nextdoor" | "criteo" | "adroll" | "applovin" | "apple" | "googletagmanager" | "tiktokshop" | "woocommerce";
      platformError?: Record<string, unknown>;
      requestId: string;
      required_group?: "publishing" | "engagement" | "messages" | "contacts" | "analytics" | "ads" | "telephony" | "accounts" | "billing" | "webhooks" | "commerce" | "creator_campaigns" | "money" | "calendar" | "files";
      type: "invalid_request_error" | "authentication_error" | "permission_error" | "not_found" | "conflict" | "rate_limit_error" | "platform_error" | "platform_rejected" | "account_disconnected" | "media_error" | "api_error";
    };
  };
}

export type Schemas = components['schemas'];
