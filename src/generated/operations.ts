// GENERATED FILE — DO NOT EDIT MANUALLY.
// Generated from the Zumpo OpenAPI specification.


import type { components } from './types.js';

export interface OperationMeta {
  readonly method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  readonly path: string;
  readonly pathParams: readonly string[];
  readonly queryParams: readonly string[];
  readonly hasBody: boolean;
  readonly bodyRequired: boolean;
  readonly bodyTransport: 'none' | 'json' | 'unsupported';
  readonly apiKeyScope?: 'team-wide' | 'full-profile-coverage';
}

export interface OperationRequestBodies {
  acceptConversationRequest: components['schemas']["AcceptConversationRequestDto"];
  acceptInvitation: components['schemas']["AcceptInvitationDto"];
  activateAutomation: never;
  activateCreatorCampaign: never;
  activateSequence: never;
  activateWorkflow: never;
  addAccountCallAssets: components['schemas']["GoogleAccountCallAssetRequestDto"];
  addAccountCallouts: components['schemas']["GoogleAccountCalloutRequestDto"];
  addAccountSitelinks: components['schemas']["GoogleAccountSitelinkRequestDto"];
  addAccountStructuredSnippets: components['schemas']["GoogleAccountSnippetRequestDto"];
  addAdConversionAssociations: components['schemas']["AdConversionAssociationBatchRequestDto"];
  addAdKeywords: components['schemas']["GoogleKeywordsRequestDto"];
  addBroadcastRecipients: components['schemas']["AddBroadcastRecipientsDto"];
  addBusinessAgentAllowlistEntry: {
    consumer_phone_number: string;
  };
  addBusinessAgentWebsite: components['schemas']["BusinessAgentWebsiteInput"];
  addCommerceDiscountCodes: {
    accountId: string;
    codes: string[];
  };
  addCommerceMarketingEngagement: {
    accountId: string;
    adSpend?: string;
    clicks?: number;
    comments?: number;
    date: string;
    impressions?: number;
    likes?: number;
    shares?: number;
    views?: number;
  };
  addCommerceProductImages: {
    accountId: string;
    images: {
      altText?: string;
      url: string;
    }[];
  };
  addConversationLabel: components['schemas']["AddConversationLabelDto"];
  addConversionAssociations: components['schemas']["ConversionAssociationBatchRequestDto"];
  addDiscordMemberRole: never;
  addEmailSharedMailbox: components['schemas']["AddSharedMailboxRequestDto"];
  addImessageGroupParticipant: never;
  addImessageSandboxContact: never;
  addMessageReaction: components['schemas']["TelegramInboxReactionRequestDto"];
  addOrgConnectionMailbox: components['schemas']["AddOrgMailboxDto"];
  addTrackingTagSharedAccount: components['schemas']["ShareTrackingTagDto"];
  addUsersToAdAudience: components['schemas']["AdAudienceUsersDto"];
  addWhatsAppGroupParticipants: components['schemas']["WhatsAppGroupParticipantsDto"];
  adjustConversions: components['schemas']["GoogleAdsConversionAdjustmentsRequestDto"];
  applyGoogleRecommendations: components['schemas']["GoogleApplyRecommendationsRequestDto"];
  approveAutomationApproval: never;
  approveCampaignDraft: never;
  approveCampaignParticipant: never;
  approveCampaignSample: never;
  approveCampaignSubmission: never;
  approveCliDeviceAuth: components['schemas']["CliDeviceUserCodeDto"];
  approvePartnershipCreator: {
    accountId: string;
    creatorUsername: string;
  };
  approvePost: components['schemas']["ApprovePostDto"];
  approveShopifyBilling: never;
  approveTeamJoinRequest: components['schemas']["ApproveTeamJoinRequestDto"];
  approveWhatsAppGroupJoinRequests: components['schemas']["WhatsAppGroupParticipantsDto"];
  archiveLeadForm: never;
  askSupportQuestion: components['schemas']["AskSupportQuestionDto"];
  assignAdAccountUser: components['schemas']["AssignAdAccountUserRequestDto"];
  assignGoogleBusinessLocation: components['schemas']["AssignGmbLocationDto"];
  assignPageUser: components['schemas']["AssignPageUserDto"];
  assignTrackingTagUser: components['schemas']["AssignTrackingTagUserDto"];
  attachAdGroupAssets: components['schemas']["GoogleAdGroupAssetsRequestDto"];
  attachAdLabel: components['schemas']["GoogleLabelTargetsRequestDto"];
  attachCampaignAssets: components['schemas']["GoogleAdsAttachCampaignAssetsRequestDto"];
  attachNumberToSipTrunk: components['schemas']["AttachNumberToSipTrunkDto"];
  auditConversionTracking: never;
  authorizeConnect: components['schemas']["ConnectAuthorizeDto"];
  autocompleteContacts: never;
  backtestAutomation: never;
  backtestAutomationDraft: components['schemas']["AutomationRequestDto"];
  batchAdCatalogProducts: {
    accountId: string;
    catalogAccountId?: string;
    requests: Array<{
      method: "CREATE" | "UPDATE" | "DELETE";
      product: {
        additionalImageUrls?: string[];
        availability?: "in stock" | "out of stock" | "preorder" | "available for order" | "discontinued" | "pending";
        brand?: string;
        category?: string;
        color?: string;
        condition?: "new" | "refurbished" | "used";
        currency?: string;
        customLabel0?: string;
        customLabel1?: string;
        customLabel2?: string;
        customLabel3?: string;
        customLabel4?: string;
        description?: string;
        gender?: "female" | "male" | "unisex";
        googleProductCategory?: string;
        gtin?: string;
        imageUrl?: string;
        inventory?: number;
        material?: string;
        mpn?: string;
        name?: string;
        pattern?: string;
        price?: number;
        productType?: string;
        retailerId: string;
        salePrice?: number;
        salePriceEndDate?: string;
        salePriceStartDate?: string;
        size?: string;
        url?: string;
        visibility?: "published" | "staging";
      };
    }>;
  };
  batchGetGoogleBusinessReviews: components['schemas']["ZernioGoogleBusinessReviewBatchInputDto"];
  blockFacebookUser: components['schemas']["FacebookBlockedUserRefDto"];
  blockWhatsAppUsers: components['schemas']["WhatsAppBlockUsersRequestDto"];
  bookmarkPost: components['schemas']["TwitterBookmarkInputDto"];
  boostPost: components['schemas']["BoostPostDto"];
  browseAdTargeting: never;
  bulkCreateContacts: components['schemas']["BulkCreateContactsDto"];
  bulkDeletePosts: components['schemas']["BulkDeletePostsDto"];
  bulkUpdateAdCampaignStatus: components['schemas']["BulkUpdateAdCampaignStatusDto"];
  bulkUploadPosts: unknown;
  calendarAvailability: components['schemas']["CalendarAvailabilityRequestDto"];
  calendarFreeBusy: components['schemas']["CalendarFreeBusyRequestDto"];
  cancelBroadcast: never;
  cancelCommerceOrder: {
    accountId: string;
    amount?: string;
    currency?: string;
    notifyCustomer?: boolean;
    reason: "customer" | "declined" | "fraud" | "inventory" | "staff" | "other";
    refund: boolean;
    restock?: boolean;
    staffNote?: string;
  };
  cancelHeldTarget: never;
  cancelImessageSender: never;
  cancelPendingTargets: never;
  cancelRfReservation: never;
  cancelScheduledEmail: never;
  cancelTrackingWindow: never;
  changeCommerceCollectionChannels: {
    accountId: string;
    publish?: string[];
    unpublish?: string[];
  };
  changeCommerceCollectionProducts: {
    accountId: string;
    add?: string[];
    remove?: string[];
  };
  changeCommerceInventory: {
    accountId: string;
    changes: {
      locationId: string;
      quantity: number;
      variantId: string;
    }[];
    mode?: "set" | "adjust";
  };
  changeCommerceProductChannels: {
    accountId: string;
    publish?: string[];
    unpublish?: string[];
  };
  changeCommerceProductState: {
    accountId: string;
    action: "activate" | "deactivate" | "archive" | "delete";
    productIds: string[];
  };
  changeCommerceProductTags: {
    accountId: string;
    add?: string[];
    productIds: string[];
    remove?: string[];
  };
  changePassword: components['schemas']["ChangePasswordDto"];
  checkPartnershipApprovedCreators: never;
  checkPhoneNumberAvailability: never;
  checkTrackingSiteHostname: components['schemas']["CheckTrackingSiteHostnameDto"];
  checkTrackingSiteProxy: never;
  checkTrackingSiteTag: never;
  checkVerification: components['schemas']["CheckVerificationDto"];
  checkWhatsAppNumberAvailability: never;
  claimShopifyInstall: components['schemas']["ShopifyInstallClaimRequestDto"];
  clearContactFieldValue: never;
  closeCreatorCampaign: never;
  completeConnect: components['schemas']["ConnectCompleteDto"];
  completeGoogleAuth: never;
  completeGoogleBusinessVerification: components['schemas']["GoogleBusinessVerificationCompleteInputDto"];
  completeMedia: never;
  completeMediaUploadLink: components['schemas']["CompleteMediaUploadLinkDto"];
  completeMetaAdsBusinessLogin: never;
  completePendingConnection: components['schemas']["ConnectPendingCompleteDto"];
  completeSsoLogin: never;
  completeTwoFactorLogin: components['schemas']["CompleteTwoFactorLoginDto"];
  completeWhatsAppPhoneSelection: components['schemas']["WhatsAppPhoneSelectionRequestDto"];
  configureTikTokAdsBrandIdentity: components['schemas']["ConfigureTikTokAdsBrandIdentityDto"];
  confirmAdChange: never;
  confirmShopifyBilling: never;
  confirmTwoFactorEnrollment: components['schemas']["ConfirmTwoFactorEnrollmentDto"];
  connectAdRollAdsCredentials: components['schemas']["AdRollAdsCredentialsRequestDto"];
  connectAds: never;
  connectAppLovinAdsCredentials: components['schemas']["AppLovinAdsCredentialsRequestDto"];
  connectAppleAdsCredentials: components['schemas']["ConnectAppleAdsCredentialsDto"];
  connectAttentiveCredentials: components['schemas']["AttentiveCredentialsRequestDto"];
  connectAwinCredentials: components['schemas']["AwinCredentialsRequestDto"];
  connectBitrix24Credentials: components['schemas']["Bitrix24CredentialsRequestDto"];
  connectBlueskyCredentials: components['schemas']["BlueskyCredentialsRequestDto"];
  connectChargebeeCredentials: components['schemas']["ChargebeeCredentialsRequestDto"];
  connectCredentials: components['schemas']["ConnectCredentialsDto"];
  connectCriteoAdsCredentials: components['schemas']["CriteoAdsCredentialsRequestDto"];
  connectCustomEndpointCredentials: components['schemas']["CustomEndpointCredentialsRequestDto"];
  connectDiscordChannel: components['schemas']["ConnectCallbackCompatibilityDto"];
  connectImpactCredentials: components['schemas']["ImpactCredentialsRequestDto"];
  connectKlaviyoCredentials: components['schemas']["KlaviyoCredentialsRequestDto"];
  connectKommoCredentials: components['schemas']["KommoCredentialsRequestDto"];
  connectLineCredentials: components['schemas']["LineCredentialsRequestDto"];
  connectMailchimpCredentials: components['schemas']["MailchimpCredentialsRequestDto"];
  connectMetaAdsBinding: components['schemas']["ConnectMetaAdsBindingDto"];
  connectNextdoorAdsCredentials: components['schemas']["NextdoorAdsCredentialsRequestDto"];
  connectOpenAIAdsCredentials: components['schemas']["OpenAIAdsCredentialsRequestDto"];
  connectOutbrainAdsCredentials: components['schemas']["OutbrainAdsCredentialsRequestDto"];
  connectPaddleCredentials: components['schemas']["PaddleCredentialsRequestDto"];
  connectPipedriveCredentials: components['schemas']["PipedriveCredentialsRequestDto"];
  connectQuoraAdsCredentials: components['schemas']["QuoraAdsCredentialsRequestDto"];
  connectShopifyWithToken: components['schemas']["ShopifyTokenConnectDto"];
  connectSlackChannel: components['schemas']["ConnectCallbackCompatibilityDto"];
  connectSnapchatAdsCredentials: components['schemas']["SnapchatAdsCredentialsRequestDto"];
  connectSpotifyAdsCredentials: components['schemas']["SpotifyAdsCredentialsRequestDto"];
  connectTaboolaAdsCredentials: components['schemas']["TaboolaAdsCredentialsRequestDto"];
  connectTradeDeskAdsCredentials: components['schemas']["TradeDeskAdsCredentialsRequestDto"];
  connectTradeDeskAdsPartner: components['schemas']["TradeDeskAdsPartnerRequestDto"];
  connectViberCredentials: components['schemas']["ViberCredentialsRequestDto"];
  connectWebflowWithSiteToken: components['schemas']["WebflowSiteTokenConnectDto"];
  connectWechatCredentials: components['schemas']["WechatCredentialsRequestDto"];
  connectWhatsAppCredentials: components['schemas']["WhatsAppCredentialsConnectRequestDto"];
  connectWhatsAppEmbeddedSignup: components['schemas']["WhatsAppEmbeddedSignupRequestDto"];
  connectWhopAdsCredentials: components['schemas']["WhopCredentialsRequestDto"];
  connectWooCommerceCredentials: components['schemas']["WooCommerceCredentialsRequestDto"];
  connectWordPressWithApplicationPassword: components['schemas']["WordPressApplicationPasswordConnectDto"];
  connectZohoCrmCredentials: components['schemas']["ZohoCrmCredentialsRequestDto"];
  countLeads: never;
  createAccountGroup: components['schemas']["CreateAccountGroupDto"];
  createAdAudience: components['schemas']["CreateAdAudienceDto"];
  createAdCampaign: components['schemas']["CreateAdCampaignDto"];
  createAdCatalog: {
    accountId: string;
    adAccountId?: string;
    businessId?: string;
    catalogAccountId?: string;
    name: string;
    vertical?: "commerce" | "adoptable_pets" | "apps_and_software" | "articles_and_publications" | "destinations" | "flights" | "generic" | "home_listings" | "hotels" | "local_service_businesses" | "media_titles" | "offer_items" | "offline_commerce" | "services" | "transactable_items" | "vehicles" | "local_service_business";
  };
  createAdCatalogFeed: {
    accountId: string;
    catalogAccountId?: string;
    name: string;
    schedule?: {
      dayOfWeek?: "SUNDAY" | "MONDAY" | "TUESDAY" | "WEDNESDAY" | "THURSDAY" | "FRIDAY" | "SATURDAY";
      hour?: number;
      interval: "HOURLY" | "DAILY" | "WEEKLY";
      url: string;
    };
  };
  createAdCatalogFeedUpload: {
    accountId: string;
    catalogAccountId?: string;
    url: string;
  };
  createAdCatalogProduct: {
    accountId: string;
    catalogAccountId?: string;
    product: {
      additionalImageUrls?: string[];
      availability?: "in stock" | "out of stock" | "preorder" | "available for order" | "discontinued" | "pending";
      brand?: string;
      category?: string;
      color?: string;
      condition?: "new" | "refurbished" | "used";
      currency: string;
      customLabel0?: string;
      customLabel1?: string;
      customLabel2?: string;
      customLabel3?: string;
      customLabel4?: string;
      description?: string;
      gender?: "female" | "male" | "unisex";
      googleProductCategory?: string;
      gtin?: string;
      imageUrl: string;
      inventory?: number;
      material?: string;
      mpn?: string;
      name: string;
      pattern?: string;
      price: number;
      productType?: string;
      retailerId: string;
      salePrice?: number;
      salePriceEndDate?: string;
      salePriceStartDate?: string;
      size?: string;
      url: string;
      visibility?: "published" | "staging";
    };
  };
  createAdCatalogProductSet: {
    accountId: string;
    catalogAccountId?: string;
    filter: Record<string, unknown>;
    name: string;
  };
  createAdConversionDestination: components['schemas']["CreateAdConversionDestinationRequestDto"];
  createAdCreative: components['schemas']["CreateAdCreativeDto"];
  createAdCustomConversion: components['schemas']["CreateAdCustomConversionRequestDto"];
  createAdInsightsReport: components['schemas']["CreateAdInsightsReportDto"];
  createAdLabel: components['schemas']["GoogleLabelRequestDto"];
  createAdNegativeKeywordList: components['schemas']["GoogleNegativeListRequestDto"];
  createAdRule: components['schemas']["CreateAdRuleRequestDto"];
  createAdSet: components['schemas']["GoogleAdGroupRequestDto"];
  createAllowedRedirect: components['schemas']["CreateAllowedRedirectDto"];
  createApiKey: components['schemas']["CreateApiKeyDto"];
  createAppleAdsAdGroup: components['schemas']["AppleAdsAdGroupCreateRequestDto"];
  createAppleAdsCampaign: components['schemas']["AppleAdsCampaignCreateRequestDto"];
  createAppleAdsKeywords: components['schemas']["AppleAdsKeywordsCreateRequestDto"];
  createAppleAdsNegativeKeywords: components['schemas']["AppleAdsNegativeKeywordsCreateRequestDto"];
  createAutomation: components['schemas']["AutomationRequestDto"];
  createAutomationTemplate: components['schemas']["AutomationTemplateRequestDto"];
  createBalanceHostedTopUp: components['schemas']["CreateBalanceHostedTopUpDto"];
  createBalanceTopUp: components['schemas']["CreateBalanceTopUpDto"];
  createBidStrategy: components['schemas']["GoogleBidStrategyRequestDto"];
  createBillingCheckout: components['schemas']["CreateBillingCheckoutDto"];
  createBlog: components['schemas']["ShopifyBlogCreateDto"];
  createBlogArticle: components['schemas']["ShopifyBlogArticleCreateDto"];
  createBlogArticleOnBlogs: components['schemas']["CreateBlogArticleOnBlogsRequestDto"];
  createBroadcast: components['schemas']["CreateBroadcastDto"];
  createBroadcastRecipientImport: components['schemas']["CreateBroadcastRecipientImportDto"];
  createBusinessAgentConnector: components['schemas']["BusinessAgentConnectorInput"];
  createBusinessAgentConnectorTool: components['schemas']["BusinessAgentConnectorToolInput"];
  createBusinessAgentFaq: components['schemas']["BusinessAgentFaqInput"];
  createBusinessAgentSkill: components['schemas']["BusinessAgentSkillInput"];
  createBusinessAgentUiSkill: components['schemas']["BusinessAgentUiSkillInput"];
  createCalendarEvent: components['schemas']["CreateCalendarEventDto"];
  createCallAd: components['schemas']["CreateCallAdDto"];
  createCampaignAdjustment: {
    amountCents: number;
    cause: string;
    participantId: string;
  };
  createCampaignInviteLink: never;
  createCampaignParticipant: {
    displayName: string;
    email?: string;
  };
  createCommentAutomation: components['schemas']["CreateCommentAutomationDto"];
  createCommerceCatalogSync: {
    accountId: string;
    catalogAccountId: string;
    catalogId: string;
  };
  createCommerceCollection: {
    accountId: string;
    descriptionHtml?: string;
    handle?: string;
    image?: {
      altText?: string;
      url: string;
    };
    productIds?: string[];
    seo?: {
      description?: string;
      title?: string;
    };
    sortOrder?: "manual" | "best_selling" | "alpha_asc" | "alpha_desc" | "price_asc" | "price_desc" | "created" | "created_desc" | "most_relevant";
    title: string;
  };
  createCommerceDiscount: {
    accountId: string;
    amount?: string;
    appliesOnEachItem?: boolean;
    code?: string;
    collectionIds?: string[];
    customerIds?: string[];
    endsAt?: string | null;
    method: "code" | "automatic";
    minimumQuantity?: number | null;
    minimumSubtotal?: string | null;
    oncePerCustomer?: boolean;
    percentage?: number;
    productIds?: string[];
    startsAt?: string;
    title: string;
    type: "percentage" | "fixed_amount" | "free_shipping";
    usageLimit?: number | null;
  };
  createCommerceDraftOrder: {
    accountId: string;
    customerId?: string;
    discount?: {
      title?: string;
      type: "percentage" | "fixed";
      value: number;
    };
    email?: string;
    lineItems: {
      price?: string;
      quantity: number;
      requiresShipping?: boolean;
      taxable?: boolean;
      title?: string;
      variantId?: string;
    }[];
    note?: string;
    shipping?: {
      price: string;
      title: string;
    };
    shippingAddress?: {
      city?: string | null;
      company?: string | null;
      countryCode: string;
      firstName?: string | null;
      lastName?: string | null;
      line1?: string | null;
      line2?: string | null;
      phone?: string | null;
      postalCode?: string | null;
      region?: string | null;
    };
    tags?: string[];
  };
  createCommerceMenu: {
    accountId: string;
    handle: string;
    items: Array<{
      items?: Array<{
        items?: Array<{
          resourceId?: string;
          title: string;
          type: "frontpage" | "collection" | "collections" | "product" | "catalog" | "page" | "blog" | "article" | "search" | "shop_policy" | "http" | "metaobject" | "customer_account_page";
          url?: string;
        }>;
        resourceId?: string;
        title: string;
        type: "frontpage" | "collection" | "collections" | "product" | "catalog" | "page" | "blog" | "article" | "search" | "shop_policy" | "http" | "metaobject" | "customer_account_page";
        url?: string;
      }>;
      resourceId?: string;
      title: string;
      type: "frontpage" | "collection" | "collections" | "product" | "catalog" | "page" | "blog" | "article" | "search" | "shop_policy" | "http" | "metaobject" | "customer_account_page";
      url?: string;
    }>;
    title: string;
  };
  createCommerceMetaobject: {
    accountId: string;
    fields: {
      key: string;
      value: string;
    }[];
    handle?: string;
    type: string;
  };
  createCommerceOrderEdit: {
    accountId: string;
    add?: {
      quantity: number;
      variantId: string;
    }[];
    notifyCustomer?: boolean;
    quantities?: {
      lineItemId: string;
      quantity: number;
      restock?: boolean;
    }[];
    staffNote?: string;
    validateOnly?: boolean;
  };
  createCommercePage: {
    accountId: string;
    bodyHtml?: string;
    handle?: string;
    isPublished?: boolean;
    title: string;
  };
  createCommerceProduct: {
    accountId: string;
    descriptionHtml?: string;
    handle?: string;
    images?: {
      altText?: string;
      url: string;
    }[];
    options?: {
      name: string;
      values: string[];
    }[];
    productType?: string;
    seo?: {
      description?: string;
      title?: string;
    };
    status?: "draft" | "active";
    tags?: string[];
    title: string;
    variants: Array<{
      compareAtPrice?: number | string | null;
      options?: {
        name: string;
        value: string;
      }[];
      price: number | string;
      sku?: string;
    }>;
    vendor?: string;
  };
  createCommerceProductOptions: {
    accountId: string;
    createVariants?: boolean;
    options: {
      name: string;
      values: string[];
    }[];
  };
  createCommerceProductVariants: {
    accountId: string;
    variants: Array<{
      compareAtPrice?: number | string | null;
      options?: {
        name: string;
        value: string;
      }[];
      price: number | string;
      sku?: string;
    }>;
  };
  createCommerceRedirect: {
    accountId: string;
    path: string;
    target: string;
  };
  createCommerceRefund: {
    accountId: string;
    amount?: string;
    currency?: string;
    lineItems?: {
      lineItemId: string;
      quantity: number;
      restock?: boolean;
    }[];
    note?: string;
    notifyCustomer?: boolean;
    shipping?: {
      amount?: string;
      full?: boolean;
    };
    validateOnly?: boolean;
  };
  createConnectCustomDomain: components['schemas']["CreateCustomDomainDto"];
  createContact: components['schemas']["CreateContactDto"];
  createContentAsset: components['schemas']["CreateContentAssetDto"];
  createConversionAction: components['schemas']["GoogleConversionActionRequestDto"];
  createConversionAuditMonitor: components['schemas']["ConversionAuditMonitorRequestDto"];
  createConversionDestination: components['schemas']["CreateConversionDestinationRequestDto"];
  createCreatorCampaign: {
    brandName: string;
    branding?: {
      brandName?: string;
      logoUrl?: string;
      primaryColor?: string;
      theme?: Record<string, unknown>;
    } | null;
    caps?: {
      maxAccountsPerParticipant?: number;
      maxParticipants?: number;
      maxSubmissionsPerParticipantPerDay?: number;
    };
    contentRules?: string | null;
    creatorPortalUrl?: string | null;
    creatorReturnOrigins?: string[];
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
    endsAt?: string | null;
    holdDays?: number;
    hostedJoinPage?: boolean;
    joinApproval?: "auto" | "manual";
    maxPostAgeMinutes?: number | null;
    name: string;
    platforms?: Array<"instagram" | "facebook" | "threads" | "tiktok">;
    profileId: string;
    requireDraftApproval?: boolean;
    sampleContentDueDays?: number;
    sampleProductIds?: string[];
    settlement?: "none" | "external";
    startsAt?: string | null;
    storeAccountId?: string | null;
    trackingDays?: number;
  };
  createCrmActivity: components['schemas']["CreateCrmActivityDto"];
  createCrmContact: components['schemas']["CreateCrmContactDto"];
  createCtwaAd: components['schemas']["CreateCtwaAdDto"];
  createCustomConversion: components['schemas']["CreateCustomConversionDto"];
  createCustomConversionGoal: components['schemas']["GoogleCustomGoalRequestDto"];
  createCustomField: components['schemas']["CreateCustomFieldDto"];
  createDiscordGuildRole: components['schemas']["DiscordGuildRoleCreateRequestDto"];
  createDiscordScheduledEvent: components['schemas']["DiscordScheduledEventCreateRequestDto"];
  createDiscordThread: components['schemas']["DiscordThreadCreateRequestDto"];
  createEmailDraft: components['schemas']["CreateEmailDraftRequestDto"];
  createEmailLabel: components['schemas']["CreateEmailLabelRequestDto"];
  createEmailSignature: components['schemas']["CreateEmailSignatureRequestDto"];
  createEventDestination: components['schemas']["CreateForwardingRuleDto"];
  createFacebookDataset: {
    accountId: string;
  };
  createFilePickerSession: components['schemas']["CreateFilePickerSessionDto"];
  createFolder: components['schemas']["CreateFolderDto"];
  createForwardingRule: components['schemas']["CreateForwardingRuleDto"];
  createGoogleAssetGroup: components['schemas']["GoogleAssetGroupRequestDto"];
  createGoogleBusinessLocation: components['schemas']["CreateGmbLocationDto"];
  createGoogleBusinessMedia: components['schemas']["ZernioGoogleBusinessMediaCreateInputDto"];
  createGoogleBusinessPlaceAction: components['schemas']["ZernioGoogleBusinessPlaceActionCreateInputDto"];
  createGoogleOrgConnection: components['schemas']["CreateGoogleOrgConnectionDto"];
  createHighDemandPeriod: components['schemas']["CreateAdHighDemandPeriodDto"];
  createImapAccount: components['schemas']["CreateImapAccountRequestDto"];
  createImessageGroup: never;
  createImessageOptInLink: components['schemas']["CreateImessageOptInLinkDto"];
  createInboxConversation: components['schemas']["InboxConversationCreateInputDto"];
  createInboxLabel: components['schemas']["CreateInboxLabelDto"];
  createInvitation: components['schemas']["CreateInvitationDto"];
  createInviteToken: components['schemas']["CreateInviteTokenDto"];
  createLead: components['schemas']["CreateLeadRequestDto"];
  createLeadForm: components['schemas']["CreateAdLeadFormDto"];
  createMediaUploadLink: components['schemas']["CreateMediaUploadLinkDto"];
  createMessagingAd: components['schemas']["CreateMessagingAdDto"];
  createMetaCreativeTest: components['schemas']["CreateMetaCreativeTestDto"];
  createMicrosoftOrgConnection: components['schemas']["CreateMicrosoftOrgConnectionDto"];
  createOAuthApp: components['schemas']["CreateOAuthAppDto"];
  createPartnershipAdCode: {
    accountId: string;
    mediaId: string;
  };
  createPhoneNumberKycLink: components['schemas']["CreateWhatsAppNumberKycLinkDto"];
  createPinterestBoard: components['schemas']["PinterestCreateBoardDto"];
  createPlatformInvite: components['schemas']["CreatePlatformInviteDto"];
  createPost: components['schemas']["CreatePostDto"];
  createPostTemplate: components['schemas']["CreatePostTemplateDto"];
  createPostsBulk: unknown;
  createProfile: components['schemas']["CreateProfileDto"];
  createQueue: components['schemas']["CreateQueueDto"];
  createQueueSlot: components['schemas']["CreateQueueScheduleRequestDto"];
  createRfPrediction: components['schemas']["CreateRfPredictionDto"];
  createRssFeed: components['schemas']["CreateRssFeedDto"];
  createScimToken: components['schemas']["CreateScimTokenDto"];
  createScimUser: components['schemas']["CreateScimUserDto"];
  createSequence: components['schemas']["CreateSequenceDto"];
  createSharedBudget: components['schemas']["GoogleSharedBudgetRequestDto"];
  createSipTrunk: components['schemas']["CreateSipTrunkDto"];
  createSmsBrand: components['schemas']["CreateSmsBrandDto"];
  createSmsCampaign: components['schemas']["CreateSmsCampaignDto"];
  createSmsOptOut: components['schemas']["SmsOptOutRequestDto"];
  createSmsSenderId: components['schemas']["CreateSmsSenderIdDto"];
  createStandaloneAd: components['schemas']["CreateStandaloneAdDto"];
  createTestLead: components['schemas']["CreateMetaTestLeadDto"];
  createTrackingAgenticOrder: components['schemas']["CreateTrackingAgenticOrderDto"];
  createTrackingLink: components['schemas']["CreateTrackingLinkDto"];
  createTrackingSite: components['schemas']["CreateTrackingSiteDto"];
  createTrackingTag: components['schemas']["CreateTrackingTagDto"];
  createTrackingTagEvent: components['schemas']["TrackingTagEventRequestDto"];
  createValueRuleSet: components['schemas']["CreateAdValueRuleSetDto"];
  createVerification: components['schemas']["CreateVerificationDto"];
  createVoiceCall: components['schemas']["CreateVoiceCallDto"];
  createWebhookEndpoint: components['schemas']["CreateWebhookDto"];
  createWebhookSettings: components['schemas']["CreateWebhookSettingsDto"];
  createWhatsAppDataset: components['schemas']["WhatsAppDatasetRequestDto"];
  createWhatsAppFlow: components['schemas']["CreateWhatsAppFlowDto"];
  createWhatsAppGroupChat: components['schemas']["CreateWhatsAppGroupDto"];
  createWhatsAppGroupInviteLink: never;
  createWhatsAppNumberKycLink: components['schemas']["CreateWhatsAppNumberKycLinkDto"];
  createWhatsAppSandboxSession: components['schemas']["CreateWhatsAppSandboxSessionRequestDto"];
  createWhatsAppTemplate: components['schemas']["WhatsAppTemplateCreateRequestDto"];
  createWorkflow: components['schemas']["CreateWorkflowDto"];
  createWorkspaceApiKey: components['schemas']["CreateWorkspaceApiKeyDto"];
  createYoutubePlaylist: components['schemas']["CreateYoutubePlaylistDto"];
  crosspostDiscordMessage: never;
  deactivateTeam: components['schemas']["DeactivateTeamDto"];
  decideThreadsPendingReply: components['schemas']["ThreadsPendingReplyDecisionDto"];
  declareEmailSendAs: components['schemas']["DeclareEmailSendAsRequestDto"];
  declineCampaignSample: {
    reason: string;
  };
  declineTeamJoinRequest: never;
  deleteAccount: never;
  deleteAccountGroup: never;
  deleteAd: never;
  deleteAdAudience: components['schemas']["DeleteAdAudienceDto"];
  deleteAdCampaign: components['schemas']["DeleteAdCampaignDto"];
  deleteAdCatalog: never;
  deleteAdCatalogProduct: never;
  deleteAdCatalogProductSet: never;
  deleteAdComment: never;
  deleteAdConversionDestination: never;
  deleteAdCreative: never;
  deleteAdNegativeKeywordList: never;
  deleteAdRule: never;
  deleteAdSet: never;
  deleteAdVideo: never;
  deleteAiProviderCredential: never;
  deleteAiProviderKey: never;
  deleteAllowedRedirect: never;
  deleteApiKey: never;
  deleteAutomation: never;
  deleteAutomationTemplate: never;
  deleteBlog: never;
  deleteBlogArticle: never;
  deleteBroadcast: never;
  deleteBusinessAgentConnector: never;
  deleteBusinessAgentConnectorTool: never;
  deleteBusinessAgentFaq: never;
  deleteBusinessAgentFile: never;
  deleteBusinessAgentSkill: never;
  deleteBusinessAgentUiSkill: never;
  deleteBusinessAgentWebsite: never;
  deleteCalendarEvent: never;
  deleteCampaignResultMetric: never;
  deleteCommentAutomation: never;
  deleteCommerceCatalogSync: never;
  deleteCommerceCollection: never;
  deleteCommerceCollectionMetafields: never;
  deleteCommerceDiscount: never;
  deleteCommerceMarketingActivity: never;
  deleteCommerceMenu: never;
  deleteCommerceMetaobject: never;
  deleteCommercePage: never;
  deleteCommercePriceListPrices: never;
  deleteCommerceProductMetafields: never;
  deleteCommerceProductOptions: never;
  deleteCommerceProductVariants: never;
  deleteCommerceRedirect: never;
  deleteConnectCustomDomain: never;
  deleteConnectionInvite: never;
  deleteContact: never;
  deleteContentAsset: never;
  deleteConversionAuditMonitor: never;
  deleteConversionDestination: never;
  deleteCustomField: never;
  deleteDiscordGuildRole: never;
  deleteDiscordMessage: never;
  deleteDiscordScheduledEvent: never;
  deleteEmailDraft: never;
  deleteEmailLabel: never;
  deleteEmailSendAs: never;
  deleteEmailSignature: never;
  deleteEventDestination: never;
  deleteForwardingRule: never;
  deleteGoogleBusinessMedia: never;
  deleteGoogleBusinessPlaceAction: never;
  deleteGoogleBusinessReviewReply: never;
  deleteGoogleBusinessReviewReplyLegacy: never;
  deleteInboxComment: never;
  deleteInboxConversation: never;
  deleteInboxLabel: never;
  deleteInboxMessage: never;
  deleteInboxReviewReply: components['schemas']["InboxReviewReplyDeleteInputDto"];
  deleteInstagramIceBreakers: never;
  deleteLead: never;
  deleteMedia: never;
  deleteMessengerGetStarted: never;
  deleteMessengerGreeting: never;
  deleteMessengerIceBreakers: never;
  deleteMessengerMenu: never;
  deleteOAuthApp: never;
  deleteOAuthClient: never;
  deleteOrgConnection: never;
  deletePartnershipAdCode: never;
  deletePaymentMethod: never;
  deletePost: never;
  deletePostRecycling: never;
  deletePostTemplate: never;
  deleteProfile: never;
  deleteQueue: never;
  deleteQueueSlot: never;
  deleteQueues: never;
  deleteRssFeed: never;
  deleteScimUser: never;
  deleteSequence: never;
  deleteSipTrunk: never;
  deleteSmsOptOut: components['schemas']["SmsOptOutRequestDto"];
  deleteSmsSenderId: never;
  deleteSsoConnection: never;
  deleteTelegramCommands: never;
  deleteTestLead: never;
  deleteTrackingLink: never;
  deleteTrackingSite: never;
  deleteTrackingTagEvent: never;
  deleteValueRuleSet: never;
  deleteWebhookEndpoint: never;
  deleteWebhookSettings: never;
  deleteWhatsAppConversationalAutomation: never;
  deleteWhatsAppFlow: never;
  deleteWhatsAppGroupChat: never;
  deleteWhatsAppSandboxSession: never;
  deleteWhatsAppTemplate: never;
  deleteWhatsAppTemplateById: never;
  deleteWhatsappBusinessUsername: components['schemas']["DeleteWhatsAppUsernameDto"];
  deleteWorkflow: never;
  denyCampaignParticipant: never;
  denyCliDeviceAuth: components['schemas']["CliDeviceUserCodeDto"];
  deprecateWhatsAppFlow: components['schemas']["WhatsAppFlowAccountDto"];
  detachAdLabel: never;
  detachNumberFromSipTrunk: never;
  disableTwoFactor: components['schemas']["DisableTwoFactorDto"];
  disableWhatsAppCalling: never;
  disableWhatsAppCallingLegacy: never;
  discardAdChange: never;
  disconnectAccount: never;
  disconnectMetaAdsBinding: never;
  discoverImapSettings: components['schemas']["DiscoverImapRequestDto"];
  dismissAdsAlert: never;
  dismissGoogleRecommendations: components['schemas']["GoogleDismissRecommendationsRequestDto"];
  downloadEmailAttachment: never;
  downloadFile: never;
  duplicateAd: components['schemas']["DuplicateAdDto"];
  duplicateAdCampaign: components['schemas']["DuplicateAdCampaignDto"];
  duplicateAdSet: components['schemas']["DuplicateAdSetDto"];
  duplicateCommerceProduct: {
    accountId: string;
    includeImages?: boolean;
    status?: "draft" | "active";
    title: string;
  };
  duplicateWorkflow: never;
  editAdNegativeKeywordListKeywords: components['schemas']["GoogleNegativeListEditKeywordsRequestDto"];
  editCampaignNegativeKeywordLists: components['schemas']["GoogleNegativeListEditRequestDto"];
  editCampaignNegativeKeywords: components['schemas']["GoogleNegativeKeywordEditRequestDto"];
  editDiscordGuildRole: components['schemas']["DiscordGuildRoleEditRequestDto"];
  editGoogleAssetGroupAssets: components['schemas']["GoogleAssetGroupAssetsRequestDto"];
  editInboxComment: components['schemas']["InboxCommentEditRequestDto"];
  editInboxMessage: components['schemas']["TelegramInboxMessageEditRequestDto"];
  editPost: components['schemas']["EditPostDto"];
  enableWhatsAppCalling: components['schemas']["WhatsAppCallingEnableRequestDto"];
  enableWhatsAppCallingLegacy: components['schemas']["WhatsAppCallingEnableRequestDto"];
  endVoiceCall: never;
  enrollContacts: components['schemas']["EnrollContactsDto"];
  estimateAdReach: components['schemas']["EstimateAdReachDto"];
  exchangeGoogleAuth: components['schemas']["GoogleAuthExchangeDto"];
  exchangeOAuthToken: components['schemas']["ExchangeOAuthTokenDto"];
  exchangeSsoLogin: components['schemas']["SsoLoginExchangeDto"];
  exportLogs: never;
  fetchGoogleBusinessVerificationOptions: components['schemas']["GoogleBusinessVerificationOptionsInputDto"];
  fetchMetaAdById: components['schemas']["FetchMetaAdRequestDto"];
  followUser: components['schemas']["TwitterFollowInputDto"];
  forgotPassword: components['schemas']["ForgotPasswordDto"];
  forwardEmailMessage: components['schemas']["ForwardEmailRequestDto"];
  generateAdPreviews: components['schemas']["GenerateAdPreviewsDto"];
  generateKeywordHistoricalMetrics: components['schemas']["GoogleAdsHistoricalMetricsRequestDto"];
  generateKeywordIdeas: components['schemas']["GoogleAdsKeywordIdeasRequestDto"];
  getAccount: never;
  getAccountCapabilities: never;
  getAccountDailyPostUsage: never;
  getAccountGroup: never;
  getAccountHealth: never;
  getAccountMetrics: never;
  getAccountPosts: never;
  getAccountSubscription: never;
  getAccountsHealth: never;
  getAd: never;
  getAdAccountBilling: never;
  getAdAccountFinance: never;
  getAdAccountHealth: never;
  getAdAccountHierarchy: never;
  getAdAccountLiveEntities: never;
  getAdAccountMetrics: never;
  getAdAnalytics: never;
  getAdAudience: never;
  getAdCampaignDetails: never;
  getAdCatalog: never;
  getAdCatalogBatch: never;
  getAdCatalogProduct: never;
  getAdChange: never;
  getAdComments: never;
  getAdConversionDestination: never;
  getAdConversionMetrics: never;
  getAdCreative: never;
  getAdInsightsReport: never;
  getAdMedia: never;
  getAdMetrics: never;
  getAdNegativeKeywordList: never;
  getAdPreviews: never;
  getAdReview: never;
  getAdRule: never;
  getAdRuleHourlyWindows: never;
  getAdSetDetails: never;
  getAdSetMetrics: never;
  getAdSetTargeting: never;
  getAdTrackingTags: never;
  getAdTree: never;
  getAdVideoStatus: never;
  getAdsActivityLog: never;
  getAdsAddonAccess: never;
  getAdsSearchTerms: never;
  getAdsTimeline: never;
  getAdvertisingCapabilities: never;
  getAdvertisingInsights: never;
  getAgentSkill: never;
  getAiAutomationSettings: never;
  getAllAccountsHealth: never;
  getAmazonAdsConnectUrl: never;
  getAnalytics: never;
  getAnalyticsAddonAccess: never;
  getAnalyticsDashboard: never;
  getAnalyticsDelta: never;
  getAnalyticsShareCard: never;
  getAnalyticsShareCardImage: never;
  getApiKey: never;
  getAppleAdsSearchTerms: never;
  getAutoRecharge: never;
  getAutomation: never;
  getAutomationApproval: never;
  getAutomationCatalog: never;
  getAutomationControls: never;
  getAutomationRun: never;
  getAutomationTemplate: never;
  getAutomationTestSample: never;
  getBalance: never;
  getBestTimeToPost: never;
  getBilling: never;
  getBillingDetails: never;
  getBillingInvoiceReceipt: never;
  getBlog: never;
  getBlogArticle: never;
  getBlueskySettings: never;
  getBroadcast: never;
  getBusinessAgentBudget: never;
  getBusinessAgentBusinessInformation: never;
  getBusinessAgentConnector: never;
  getBusinessAgentConnectorLogs: never;
  getBusinessAgentConnectorTool: never;
  getBusinessAgentEvent: never;
  getBusinessAgentFaq: never;
  getBusinessAgentFile: never;
  getBusinessAgentSkill: never;
  getBusinessAgentStatus: never;
  getBusinessAgentUiSkill: never;
  getBusinessAgentWebsite: never;
  getCalendarEvent: never;
  getCall: never;
  getCallRecording: never;
  getCallsUsage: never;
  getCampaignAdResults: never;
  getCampaignAdSchedule: never;
  getCampaignAnalytics: never;
  getCampaignBidding: never;
  getCampaignConversionGoals: never;
  getCampaignDraft: never;
  getCampaignManagerConnectUrl: never;
  getCampaignManagerFloodlightReport: never;
  getCampaignManagerStandardReport: never;
  getCampaignMetrics: never;
  getCampaignParticipant: never;
  getCampaignReport: never;
  getCampaignResultEvents: never;
  getCampaignResultProfit: never;
  getCampaignResultsTotals: never;
  getCampaignResultsUpload: never;
  getCampaignSubmission: never;
  getCampaignTargeting: never;
  getChargebeeSettings: never;
  getCommentAutomation: never;
  getCommentLinkTracking: never;
  getCommerceCatalogSync: never;
  getCommerceCollection: never;
  getCommerceCustomer: never;
  getCommerceDiscount: never;
  getCommerceDraftOrder: never;
  getCommerceMenu: never;
  getCommerceMetaobject: never;
  getCommerceOrder: never;
  getCommercePage: never;
  getCommerceProduct: never;
  getCommerceStore: never;
  getConnectCustomDomain: never;
  getConnectHandoff: never;
  getConnectUrl: never;
  getConnectWelcomeScreen: never;
  getConnectionInvite: never;
  getContact: never;
  getContactChannels: never;
  getContentDecay: never;
  getContentFormatBreakdown: never;
  getContentRetention: never;
  getConversationAutomationHold: never;
  getConversionDestination: never;
  getConversionMetrics: never;
  getConversionPaths: never;
  getConversionsQuality: never;
  getCreatorCampaign: never;
  getCreatorPayouts: never;
  getCreatorPortal: never;
  getCrmContact: never;
  getCrmDeal: never;
  getCrmSettings: never;
  getCrmSyncStatus: never;
  getCurrentSession: never;
  getCurrentUser: never;
  getCustomField: never;
  getDailyMetrics: never;
  getDiscordChannels: never;
  getDiscordGuildMember: never;
  getDiscordScheduledEvent: never;
  getDiscordSettings: never;
  getDsaDefaults: never;
  getDsaRecommendations: never;
  getEmailConnectUrl: never;
  getEmailDraft: never;
  getEmailMessage: never;
  getEmailSignature: never;
  getEmailThread: never;
  getEvent: never;
  getEventsAccuracy: never;
  getEventsOverview: never;
  getEventsOverviewDaily: never;
  getFacebookDemographics: never;
  getFacebookPageImages: never;
  getFacebookPageInfo: never;
  getFacebookPageInsights: never;
  getFacebookPages: never;
  getFacebookPostEarnings: never;
  getFacebookPostReactions: never;
  getFile: never;
  getFileShareLink: never;
  getFollowerStats: never;
  getForwardingRule: never;
  getGmbAttributeMetadata: never;
  getGmbLocations: never;
  getGohighlevelConnectUrl: never;
  getGohighlevelFunnelTracking: never;
  getGohighlevelSettings: never;
  getGoogleAnalyticsConnectUrl: never;
  getGoogleAnalyticsMetadata: never;
  getGoogleAssetGroup: never;
  getGoogleBusinessAccountPerformanceLegacy: never;
  getGoogleBusinessAttributes: never;
  getGoogleBusinessFoodMenus: never;
  getGoogleBusinessLocationDetails: never;
  getGoogleBusinessPerformance: never;
  getGoogleBusinessPost: never;
  getGoogleBusinessReview: never;
  getGoogleBusinessReviewNative: never;
  getGoogleBusinessReviews: never;
  getGoogleBusinessSearchKeywords: never;
  getGoogleBusinessServices: never;
  getGoogleBusinessVerifications: never;
  getGoogleSearchConsoleConnectUrl: never;
  getHealth: never;
  getHubSpotConnectUrl: never;
  getHubSpotSettings: never;
  getImessageGroup: never;
  getImessageSender: never;
  getInboxAddonAccess: never;
  getInboxConversation: never;
  getInboxConversationAnalytics: never;
  getInboxConversationMessages: never;
  getInboxHeatmap: never;
  getInboxMetrics: never;
  getInboxPostComments: never;
  getInboxResponseTime: never;
  getInboxSettings: never;
  getInboxSourceBreakdown: never;
  getInboxTopAccounts: never;
  getInboxUnreadCount: never;
  getInboxVolume: never;
  getInsightMetrics: never;
  getInstagramAccountInsights: never;
  getInstagramAudio: never;
  getInstagramBusinessDiscovery: never;
  getInstagramDemographics: never;
  getInstagramFollowStatus: never;
  getInstagramFollowerHistory: never;
  getInstagramIceBreakers: never;
  getInstagramMentionedComment: never;
  getInstagramMentionedMedia: never;
  getInstagramOnlineFollowers: never;
  getInstagramPublishingLimit: never;
  getInstagramStoryInsights: never;
  getIosFourteenCampaignLimits: never;
  getJob: never;
  getJobResult: never;
  getLatestConversionAudit: never;
  getLeadForm: never;
  getLinkedInAggregateAnalytics: never;
  getLinkedInBidPricing: components['schemas']["LinkedInBidPricingRequestDto"];
  getLinkedInDemographics: never;
  getLinkedInMentions: never;
  getLinkedInOrgAggregateAnalytics: never;
  getLinkedInOrganizations: never;
  getLinkedInPostAnalytics: never;
  getLinkedInPostReactions: never;
  getLinkedInSupplyForecast: components['schemas']["LinkedInSupplyForecastRequestDto"];
  getLogFacets: never;
  getLogHistogram: never;
  getLtvCohorts: never;
  getMediaPresignedUrl: components['schemas']["PresignMediaDto"];
  getMediaUploadLink: never;
  getMessageAttachment: never;
  getMessengerContact: never;
  getMessengerGetStarted: never;
  getMessengerGreeting: never;
  getMessengerIceBreakers: never;
  getMessengerMenu: never;
  getMetaConversionAudit: never;
  getMetaCreativeTest: never;
  getMetaSavedAudience: never;
  getMetricsCatalog: never;
  getNextQueueSlot: never;
  getNotificationSettings: never;
  getOAuthApp: never;
  getOAuthUserInfo: never;
  getOrgConnection: never;
  getPaddleSettings: never;
  getPageWebhookSubscription: never;
  getPendingOAuthData: never;
  getPhoneNumber: never;
  getPhoneNumberRemediation: never;
  getPinterestAccountInsights: never;
  getPinterestBoards: never;
  getPost: never;
  getPostAuthenticity: never;
  getPostMetrics: never;
  getPostPoll: never;
  getPostSamples: never;
  getPostTimeline: never;
  getPostingFrequency: never;
  getProduct: never;
  getProfile: never;
  getProfileLimits: never;
  getQueue: never;
  getRedditFeed: never;
  getRedditFlairs: never;
  getRedditPostComments: never;
  getRedditSubreddits: never;
  getRfPrediction: never;
  getSalesforceConnectUrl: never;
  getSalesforceSettings: never;
  getScheduledEmail: never;
  getScimServiceProviderConfig: never;
  getScimUser: never;
  getSequence: never;
  getSharedAutomationTemplate: never;
  getShopifyBilling: never;
  getShopifyConnectUrl: never;
  getSlackSettings: never;
  getSmsBrand: never;
  getSmsCampaign: never;
  getSmsMessage: never;
  getSmsSenderId: never;
  getSmsUsage: never;
  getSnapchatPublicProfileInsights: never;
  getSsoConnection: never;
  getStatus: never;
  getStoreSettings: never;
  getStripeConnectUrl: never;
  getStripeSettings: never;
  getSubredditRules: never;
  getSupportAnswer: never;
  getSurveyAnswers: never;
  getSurveyAnswersByPath: never;
  getTagNewAds: never;
  getTelegramCommands: never;
  getTikTokAccountInsights: never;
  getTikTokBusinessConnectUrl: never;
  getTikTokCreatorInfo: never;
  getTikTokDemographics: never;
  getTikTokShopConnectUrl: never;
  getTikTokSmartPlusAdReview: never;
  getTikTokSmartPlusMaterialReport: never;
  getTikTokUserProfile: never;
  getTrackingLink: never;
  getTrackingLinkStats: never;
  getTrackingSite: never;
  getTrackingSiteDnsSetup: never;
  getTrackingTag: never;
  getTrackingTagDiagnostics: never;
  getTrackingTagStats: never;
  getTrackingTagStoreInstall: never;
  getTrackingWindow: never;
  getTweet: never;
  getTwoFactorStatus: never;
  getUsage: never;
  getUsageSpend: never;
  getUsageStats: never;
  getUser: never;
  getValueRuleSet: never;
  getVerification: never;
  getVoiceCall: never;
  getVoiceCallEstimate: never;
  getVoiceCallRecording: never;
  getWebflowConnectUrl: never;
  getWebhookCredentials: never;
  getWebhookDeliveryStats: never;
  getWebhookEndpoint: never;
  getWebhookLogFacets: never;
  getWebhookLogHistogram: never;
  getWebhookLogs: never;
  getWebhookSettings: never;
  getWechatConnectUrl: never;
  getWechatIpWhitelist: never;
  getWechatServerConfig: never;
  getWhatsAppBlockStatus: never;
  getWhatsAppBlockedUsers: never;
  getWhatsAppBusinessProfile: never;
  getWhatsAppCall: never;
  getWhatsAppCallEstimate: never;
  getWhatsAppCallPermissions: never;
  getWhatsAppCallRecording: never;
  getWhatsAppCalling: never;
  getWhatsAppCallingConfig: never;
  getWhatsAppCommerceSettings: never;
  getWhatsAppConversationalAutomation: never;
  getWhatsAppDataset: never;
  getWhatsAppDisplayName: never;
  getWhatsAppFlow: never;
  getWhatsAppFlowJson: never;
  getWhatsAppFlowPreview: never;
  getWhatsAppFlowsEncryptionKey: never;
  getWhatsAppGroupChat: never;
  getWhatsAppLibraryTemplate: never;
  getWhatsAppMedia: never;
  getWhatsAppNumberInfo: never;
  getWhatsAppNumberKycForm: never;
  getWhatsAppNumberRemediation: never;
  getWhatsAppPhoneNumber: never;
  getWhatsAppPhoneNumbers: never;
  getWhatsAppPricingAnalytics: never;
  getWhatsAppSdkConfig: never;
  getWhatsAppTemplate: never;
  getWhatsAppTemplateById: never;
  getWhatsAppTemplates: never;
  getWhatsappBusinessUsername: never;
  getWhatsappBusinessUsernameSuggestions: never;
  getWhopSettings: never;
  getWixConnectUrl: never;
  getWordPressAuthUrl: never;
  getWorkflow: never;
  getWorkflowVersion: never;
  getWorkspace: never;
  getXApiPricing: never;
  getYouTubeChannelInsights: never;
  getYouTubeDailyViews: never;
  getYouTubeDemographics: never;
  getYouTubeVideoRetention: never;
  getYoutubeCaptions: never;
  getYoutubePlaylists: never;
  getZernioAutomationTemplate: never;
  grantBusinessPartner: components['schemas']["GrantMetaPagePartnerDto"];
  handleOAuthCallback: components['schemas']["ConnectCallbackCompatibilityDto"];
  hideAdComment: components['schemas']["AdCommentHideRequestDto"];
  hideInboxComment: components['schemas']["ThreadsInboxCommentVisibilityRequestDto"];
  hidePost: never;
  hideThreadsReply: never;
  importEmailSignatures: never;
  initiateCliDeviceAuth: components['schemas']["InitiateCliDeviceAuthDto"];
  initiateTelegramConnect: components['schemas']["TelegramConnectDirectRequestDto"];
  initiateWhatsAppCall: components['schemas']["WhatsAppCallInitiateRequestDto"];
  inspectGoogleSearchConsoleUrl: components['schemas']["SearchConsoleUrlInspectionRequestDto"];
  installAutomationTemplate: components['schemas']["InstallAutomationTemplateRequestDto"];
  installSharedAutomationTemplate: components['schemas']["InstallAutomationTemplateRequestDto"];
  installTrackingSiteWithTagManager: components['schemas']["InstallTrackingSiteWithTagManagerDto"];
  installTrackingTagOnStore: {
    adAccountId?: string;
    sidebarId?: string;
    storeAccountId: string;
    verifyHomepage?: boolean;
  };
  installZernioAutomationTemplate: components['schemas']["InstallAutomationTemplateRequestDto"];
  inviteAdAccountToManager: components['schemas']["GoogleManagerInviteRequestDto"];
  inviteAdAccountUser: components['schemas']["GoogleUserInviteRequestDto"];
  joinCreatorCampaign: {
    displayName?: string;
    email?: string;
  };
  launchCampaignAds: {
    accountId: string;
    adAccountId: string;
    adSetId?: string;
    body?: string;
    callToAction?: "LEARN_MORE" | "SHOP_NOW" | "SIGN_UP" | "BOOK_TRAVEL" | "CONTACT_US" | "DOWNLOAD" | "GET_OFFER" | "GET_QUOTE" | "SUBSCRIBE" | "WATCH_MORE" | "ADD_TO_CART" | "APPLY_NOW" | "BOOK_NOW" | "BUY_TICKETS" | "DONATE" | "DONATE_NOW" | "GET_DIRECTIONS" | "GET_SHOWTIMES" | "LISTEN_NOW" | "ORDER_NOW" | "PLAY_GAME" | "REQUEST_TIME" | "SEE_MENU" | "START_ORDER" | "INSTALL_MOBILE_APP" | "USE_APP" | "REGISTER" | "JOIN" | "ATTEND" | "REQUEST_DEMO" | "VIEW_QUOTE" | "APPLY" | "SEE_MORE" | "BUY_NOW";
    dailyBudget?: number;
    existingCampaignId?: string;
    headline?: string;
    identity: "brand" | "creator";
    linkUrl?: string;
    network: "meta" | "tiktok";
    status?: "ACTIVE" | "PAUSED";
    submissionIds: string[];
  };
  likeInboxComment: components['schemas']["InboxCommentLikeRequestDto"];
  likePost: components['schemas']["InboxPostLikeRequestDto"];
  linkTrackingSiteAdAccount: components['schemas']["LinkTrackingSiteAdAccountDto"];
  linkWhatsAppCatalog: components['schemas']["LinkWhatsAppCatalogDto"];
  listAccountCallAssets: never;
  listAccountCallouts: never;
  listAccountGroups: never;
  listAccountSitelinks: never;
  listAccountSounds: never;
  listAccountStructuredSnippets: never;
  listAccounts: never;
  listAdAccountRuleAlerts: never;
  listAdAccountUserInvitationApprovals: never;
  listAdAccountUserInvitations: never;
  listAdAccountUsers: never;
  listAdAccounts: never;
  listAdAudiences: never;
  listAdCampaigns: never;
  listAdCatalogFeedUploads: never;
  listAdCatalogFeeds: never;
  listAdCatalogProductSets: never;
  listAdCatalogProducts: never;
  listAdCatalogs: never;
  listAdChanges: never;
  listAdConversionAssociations: never;
  listAdConversionDestinations: never;
  listAdConversionGoals: never;
  listAdCreatives: never;
  listAdCustomConversions: never;
  listAdGroupAssets: never;
  listAdImages: never;
  listAdKeywords: never;
  listAdLabels: never;
  listAdNegativeKeywordLists: never;
  listAdPresets: never;
  listAdRuleActivity: never;
  listAdRuleAlerts: never;
  listAdRuleRuns: never;
  listAdRuleTemplates: never;
  listAdRules: never;
  listAdSets: never;
  listAdStudies: never;
  listAdVideos: never;
  listAds: never;
  listAdsAlerts: never;
  listAdsBusinessCenters: never;
  listAdsByPerformance: never;
  listAdsInstagramAccounts: never;
  listAdsInstagramPosts: never;
  listAdsTikTokIdentities: never;
  listAdvertisableApplications: never;
  listAdvertisingAccounts: never;
  listAdvertisingEntities: never;
  listAgentSkills: never;
  listAiProviderKeys: never;
  listAiProviders: never;
  listAllowedRedirects: never;
  listApiKeys: never;
  listAppleAdsImpressionShare: never;
  listAppleAdsKeywords: never;
  listAppleAdsLowVolumeSearchTerms: never;
  listAppleAdsNegativeKeywords: never;
  listAppleAdsSearchTermPopularity: never;
  listAuditLog: never;
  listAutomationActions: never;
  listAutomationApprovals: never;
  listAutomationChecks: never;
  listAutomationRuns: never;
  listAutomationTemplates: never;
  listAutomations: never;
  listBalanceTopUps: never;
  listBidStrategies: never;
  listBillingInvoices: never;
  listBlogArticles: never;
  listBlogDrafts: never;
  listBlogs: never;
  listBroadcastRecipients: never;
  listBroadcasts: never;
  listBusinessAgentAllowlist: never;
  listBusinessAgentConnectorTools: never;
  listBusinessAgentConnectors: never;
  listBusinessAgentFaqs: never;
  listBusinessAgentFiles: never;
  listBusinessAgentSettings: never;
  listBusinessAgentSkills: never;
  listBusinessAgentUiSkills: never;
  listBusinessAgentWebsites: never;
  listBusinessPartners: never;
  listCalendarEventInstances: never;
  listCalendarEvents: never;
  listCalendars: never;
  listCalls: never;
  listCampaignAssets: never;
  listCampaignDrafts: never;
  listCampaignLedger: never;
  listCampaignManagerProfiles: never;
  listCampaignNegativeKeywordLists: never;
  listCampaignNegativeKeywords: never;
  listCampaignOrders: never;
  listCampaignParticipants: never;
  listCampaignPayables: never;
  listCampaignResultConversionActions: never;
  listCampaignResultMetrics: never;
  listCampaignResults: never;
  listCampaignSamples: never;
  listCampaignSubmissions: never;
  listChangelog: never;
  listCommentAutomationLogs: never;
  listCommentAutomations: never;
  listCommerceCatalogSyncs: never;
  listCommerceChannels: never;
  listCommerceCollectionMetafields: never;
  listCommerceCollections: never;
  listCommerceCustomers: never;
  listCommerceDiscounts: never;
  listCommerceInventory: never;
  listCommerceLocations: never;
  listCommerceMarkets: never;
  listCommerceMenus: never;
  listCommerceMetaobjectDefinitions: never;
  listCommerceMetaobjects: never;
  listCommerceOrders: never;
  listCommercePages: never;
  listCommercePriceLists: never;
  listCommerceProductMetafields: never;
  listCommerceProducts: never;
  listCommerceRedirects: never;
  listConnectCustomDomains: never;
  listConnectedApps: never;
  listConnectionInvites: never;
  listContactGroups: never;
  listContactTags: never;
  listContacts: never;
  listContentAssets: never;
  listConversationLabels: never;
  listConversionActions: never;
  listConversionAssociations: never;
  listConversionAuditMonitors: never;
  listConversionDestinations: never;
  listCreatorCampaignAdLaunches: never;
  listCreatorCampaignReferralCodes: never;
  listCreatorCampaignSubmissionAds: never;
  listCreatorCampaigns: never;
  listCrmDeals: never;
  listCrmOwners: never;
  listCustomConversionGoals: never;
  listCustomConversions: never;
  listCustomFields: never;
  listDiscordGuildMembers: never;
  listDiscordGuildRoles: never;
  listDiscordPinnedMessages: never;
  listDiscordScheduledEvents: never;
  listEmailDrafts: never;
  listEmailFolders: never;
  listEmailLabels: never;
  listEmailMessages: never;
  listEmailSendAs: never;
  listEmailSharedMailboxes: never;
  listEmailSignatures: never;
  listEmailThreads: never;
  listEventDestinations: never;
  listEventNames: never;
  listEvents: never;
  listExternalPosts: never;
  listFacebookAlbums: never;
  listFacebookBlockedUsers: never;
  listFacebookPages: never;
  listFacebookTaggedPosts: never;
  listFacebookVisitorPosts: never;
  listFiles: never;
  listFormLeads: never;
  listForwardingRules: never;
  listGohighlevelAudienceSyncs: never;
  listGoogleAnalyticsProperties: never;
  listGoogleAssetGroups: never;
  listGoogleBusinessCategories: never;
  listGoogleBusinessLocations: never;
  listGoogleBusinessMedia: never;
  listGoogleBusinessPlaceActions: never;
  listGoogleBusinessPosts: never;
  listGoogleBusinessReviews: never;
  listGoogleBusinessSearchKeywords: never;
  listGoogleRecommendations: never;
  listGoogleSearchConsoleSitemaps: never;
  listGoogleSearchConsoleSites: never;
  listHighDemandPeriods: never;
  listHubSpotContactProperties: never;
  listImessageAudience: never;
  listImessageAvailableNumbers: never;
  listImessageSandboxContacts: never;
  listImessageSenderOrders: never;
  listImessageSenders: never;
  listInboxComments: never;
  listInboxConversationAnalytics: never;
  listInboxConversations: never;
  listInboxLabels: never;
  listInboxMentions: never;
  listInboxReviews: never;
  listInstagramCollaborationInvites: never;
  listInstagramLiveMedia: never;
  listInstagramMediaCollaborators: never;
  listInstagramPages: never;
  listInstagramStories: never;
  listInstagramTaggedMedia: never;
  listInvitations: never;
  listJobs: never;
  listLeadForms: never;
  listLeads: never;
  listLinkedInOrganizations: never;
  listLocalServicesLeadConversations: never;
  listLocalServicesLeads: never;
  listLogs: never;
  listMetaAdsAuthorizations: never;
  listMetaAdsBindings: never;
  listMetaBusinessUsers: never;
  listMetaBusinesses: never;
  listMetaSavedAudiences: never;
  listOAuthApps: never;
  listOperations: never;
  listOrgConnectionUsers: never;
  listOrgConnections: never;
  listPageUsers: never;
  listPartnershipAdContent: never;
  listPartnershipAdPermissions: never;
  listPartnershipBoostAccess: never;
  listPartnershipCreatorPosts: never;
  listPaymentMethods: never;
  listPendingConnectionResources: never;
  listPhoneNumberCountries: never;
  listPhoneNumbers: never;
  listPinterestBoardSections: never;
  listPinterestBoardsForSelection: never;
  listPlatforms: never;
  listPostAuthenticity: never;
  listPostLogs: never;
  listPostTemplates: never;
  listPosts: never;
  listProducts: never;
  listProfiles: never;
  listQueueSlots: never;
  listQueues: never;
  listRssFeedItems: never;
  listRssFeeds: never;
  listScheduledEmails: never;
  listScimResourceTypes: never;
  listScimSchemas: never;
  listScimTokens: never;
  listScimUsers: never;
  listSequenceEnrollments: never;
  listSequences: never;
  listSessions: never;
  listSharedBudgets: never;
  listSipTrunks: never;
  listSlackChannels: never;
  listSlackMembers: never;
  listSmsBrands: never;
  listSmsCampaigns: never;
  listSmsCarrierOptOuts: never;
  listSmsMessages: never;
  listSmsOptOuts: never;
  listSmsSenderIds: never;
  listSnapchatProfiles: never;
  listSupportAnswers: never;
  listTagManagerContainers: never;
  listTeamJoinRequests: never;
  listTeamMembers: never;
  listTeamWebhookDeliveries: never;
  listThreadsAuthoredReplies: never;
  listThreadsPendingReplies: never;
  listThreadsPostConversation: never;
  listThreadsPostReplies: never;
  listTikTokAdPixels: never;
  listTikTokCommercialMusic: never;
  listTikTokPublicVideos: never;
  listTikTokSmartPlusReviews: never;
  listTrackingLinks: never;
  listTrackingSiteAdAccounts: never;
  listTrackingSiteAdClicks: never;
  listTrackingSiteRecentHits: never;
  listTrackingSiteSeenEvents: never;
  listTrackingSites: never;
  listTrackingTagAdvertiserDefinedEvents: never;
  listTrackingTagEvents: never;
  listTrackingTagPartners: never;
  listTrackingTagSharedAccounts: never;
  listTrackingTagUsers: never;
  listTrackingTags: never;
  listTrackingWindows: never;
  listUsers: never;
  listValueRuleSets: never;
  listVoiceCalls: never;
  listWebhookDeliveries: never;
  listWebhookEndpoints: never;
  listWhatsAppAccountEvents: never;
  listWhatsAppCalls: never;
  listWhatsAppCatalogs: never;
  listWhatsAppConversions: never;
  listWhatsAppFlowResponses: never;
  listWhatsAppFlowVersions: never;
  listWhatsAppFlows: never;
  listWhatsAppGroupChats: never;
  listWhatsAppGroupJoinRequests: never;
  listWhatsAppNumberCountries: never;
  listWhatsAppPhoneNumbers: never;
  listWhatsAppSandboxSessions: never;
  listWorkflowExecutionEvents: never;
  listWorkflowExecutions: never;
  listWorkflowVersions: never;
  listWorkflows: never;
  listWorkspaces: never;
  login: components['schemas']["LoginDto"];
  logout: never;
  lookupLinkedInOrganization: never;
  lookupSmsNumber: never;
  manageAccountSubscription: never;
  markConversationRead: components['schemas']["MarkInboxConversationReadRequestDto"];
  moveAccountToProfile: components['schemas']["MoveAccountToProfileDto"];
  moveCampaignParticipant: {
    targetCampaignId: string;
  };
  moveWhatsAppNumberToProfile: components['schemas']["MoveWhatsAppNumberToProfileDto"];
  onboardBusinessAgent: never;
  openCliDeviceAuth: components['schemas']["CliDeviceUserCodeDto"];
  openTrackingWindow: components['schemas']["OpenTrackingWindowDto"];
  orderImessageSender: never;
  parkAccounts: components['schemas']["ParkAccountsRequestDto"];
  patchAccountGroup: components['schemas']["UpdateAccountGroupDto"];
  patchPostLegacy: components['schemas']["PatchPostDto"];
  patchProfile: components['schemas']["UpdateProfileDto"];
  patchScimUser: components['schemas']["ScimPatchOpDto"];
  pauseAutomation: never;
  pauseCreatorCampaign: never;
  pauseProfilePublishing: never;
  pauseSequence: never;
  pauseWorkflow: never;
  pinDiscordMessage: never;
  pinInboxComment: components['schemas']["InboxCommentPinRequestDto"];
  pinPost: components['schemas']["PinPostDto"];
  pollCliDeviceAuth: never;
  pollRssFeed: never;
  prepareMedia: components['schemas']["PrepareMediaDto"];
  presignCreatorDraftUpload: {
    contentType: "video/mp4" | "video/quicktime" | "video/webm" | "image/jpeg" | "image/png" | "image/webp";
    filename: string;
    size: number;
  };
  presignMedia: components['schemas']["PresignMediaDto"];
  previewAdRule: never;
  previewAutomation: never;
  previewAutomationDraft: components['schemas']["AutomationRequestDto"];
  previewBalanceTopUp: components['schemas']["PreviewBalanceTopUpDto"];
  previewQueue: never;
  previewShopifyInstallClaim: components['schemas']["ShopifyInstallClaimPreviewRequestDto"];
  publishWhatsAppFlow: components['schemas']["WhatsAppFlowAccountDto"];
  purchasePhoneNumber: components['schemas']["PurchaseWhatsAppPhoneNumberDto"];
  purchaseWhatsAppPhoneNumber: components['schemas']["PurchaseWhatsAppPhoneNumberDto"];
  purgeInboxConversations: components['schemas']["PurgeInboxRequestDto"];
  putAiProviderCredential: components['schemas']["PutAiProviderCredentialDto"];
  putSsoConnection: components['schemas']["PutSsoConnectionDto"];
  queryAdInsights: never;
  queryGoogleAds: components['schemas']["QueryGoogleAdsRequestDto"];
  queryGoogleAnalytics: components['schemas']["QueryGoogleAnalyticsStandardRequestDto"] | components['schemas']["QueryGoogleAnalyticsRealtimeRequestDto"];
  queryGoogleSearchConsoleSearchAnalytics: components['schemas']["SearchConsoleSearchAnalyticsRequestDto"];
  queryMetaAds: components['schemas']["QueryMetaAdsRequestDto"];
  queryTikTokAds: components['schemas']["QueryTikTokAdsRequestDto"];
  raiseCreatorCampaignBudget: {
    budgetCents: number;
  };
  rankAdsInAdSet: never;
  readBusinessAgentEvals: never;
  readConnectAttempt: components['schemas']["ConnectAttemptDto"];
  rebindMetaAdsBinding: components['schemas']["RebindMetaAdsBindingDto"];
  receiveTelegramIncoming: never;
  recoverCreatorPortalLinks: {
    campaignId?: string;
    email: string;
  };
  recyclePost: components['schemas']["RecyclePostDto"];
  redeliverWebhookEvent: components['schemas']["RedeliverWebhookEventDto"];
  refreshBusinessAgentConnectorTools: never;
  regenerateRecoveryCodes: components['schemas']["RegenerateRecoveryCodesDto"];
  register: components['schemas']["RegisterDto"];
  registerImessageSender: components['schemas']["RegisterImessageSenderDto"];
  registerOAuthClient: components['schemas']["RegisterOAuthClientDto"];
  registerWhatsAppNumber: components['schemas']["RegisterWhatsAppNumberRequestDto"];
  reinstateCampaignParticipant: never;
  rejectAutomationApproval: never;
  rejectCampaignDraft: {
    reason: string;
  };
  rejectCampaignSubmission: {
    reason: string;
  };
  rejectPost: components['schemas']["RejectPostDto"];
  rejectWhatsAppGroupJoinRequests: components['schemas']["WhatsAppGroupParticipantsDto"];
  releaseConversationAutomationHold: components['schemas']["ReleaseConversationAutomationHoldDto"];
  releasePhoneNumber: never;
  releaseWhatsAppPhoneNumber: never;
  remediatePhoneNumber: components['schemas']["RemediateWhatsAppNumberDto"];
  remediateWhatsAppNumber: components['schemas']["RemediateWhatsAppNumberDto"];
  removeAccountCallAsset: never;
  removeAccountCallout: never;
  removeAccountSitelink: never;
  removeAccountStructuredSnippet: never;
  removeAdAccountUser: never;
  removeAdAudienceUsers: components['schemas']["AdAudienceUsersDto"];
  removeAdConversionAssociations: never;
  removeAdGroupAssets: never;
  removeAdKeyword: never;
  removeAdLabel: never;
  removeBookmark: never;
  removeBusinessAgentAllowlistEntry: never;
  removeCampaignAssets: never;
  removeCampaignParticipant: never;
  removeCommerceProductImages: never;
  removeConversationLabel: never;
  removeConversionAssociations: never;
  removeCreatorAccount: never;
  removeCustomConversionGoal: never;
  removeDiscordMemberRole: never;
  removeGoogleAssetGroup: never;
  removeImessageGroupParticipant: never;
  removeImessageSandboxContact: never;
  removeMessageReaction: never;
  removePageUser: never;
  removePartnershipApprovedCreator: never;
  removeTeamMember: never;
  removeTrackingTagFromStore: never;
  removeTrackingTagSharedAccount: components['schemas']["ShareTrackingTagDto"];
  removeTrackingTagUser: never;
  removeUser: never;
  removeUsersFromAdAudience: components['schemas']["AdAudienceUsersDto"];
  removeWhatsAppGroupParticipants: components['schemas']["WhatsAppGroupParticipantsDto"];
  reopenCampaignSubmission: never;
  reorderCommerceCollectionProducts: {
    accountId: string;
    moves: {
      position: number;
      productId: string;
    }[];
  };
  reorderCommerceProductImages: {
    accountId: string;
    imageIds: string[];
  };
  replaceAdAudienceCompanies: components['schemas']["ReplaceAdAudienceCompaniesDto"];
  replaceAdNegativeKeywordListKeywords: components['schemas']["GoogleNegativeListKeywordsRequestDto"];
  replaceBusinessAgentBudget: components['schemas']["BusinessAgentBudgetsInput"];
  replaceBusinessAgentBusinessInformation: components['schemas']["BusinessAgentBusinessInformationInput"];
  replaceCampaignNegativeKeywordLists: components['schemas']["GoogleNegativeListsRequestDto"];
  replaceCampaignNegativeKeywords: components['schemas']["GoogleNegativeKeywordsRequestDto"];
  replaceGoogleListingGroupFilters: components['schemas']["GoogleListingTreeRequestDto"];
  replaceScimUser: components['schemas']["ReplaceScimUserDto"];
  replyEmailMessage: components['schemas']["ReplyEmailRequestDto"];
  replyToAdComment: components['schemas']["AdCommentReplyRequestDto"];
  replyToGoogleBusinessReview: components['schemas']["ZernioGoogleBusinessReviewReplyInputDto"];
  replyToInboxPost: components['schemas']["YoutubeCommentReplyInputDto"];
  replyToInboxReview: components['schemas']["InboxReviewReplyInputDto"];
  replyToMention: components['schemas']["InboxMentionReplyInputDto"];
  requestCampaignDraftRevision: {
    comments?: Array<{
      atMs?: number | null;
      body: string;
    }>;
    note?: string;
  };
  requestCreatorSample: {
    note?: string;
    productId: string;
    shippingAddress: {
      city: string;
      country: string;
      line1: string;
      line2?: string;
      name: string;
      phone?: string;
      postalCode: string;
      region?: string;
    };
    variantId?: string;
  };
  requestTeamDeactivation: never;
  requestWhatsAppVerificationCode: components['schemas']["RequestWhatsAppCodeDto"];
  resendCampaignParticipantInvite: never;
  reserveImessageAvailableNumber: never;
  reserveRfPrediction: components['schemas']["ReserveRfPredictionDto"];
  resetBusinessAgentBusinessInformation: never;
  resetPassword: components['schemas']["ResetPasswordDto"];
  resolveMediaUploadLink: components['schemas']["ResolveMediaUploadLinkDto"];
  respondToInstagramCollaborationInvite: components['schemas']["RespondInstagramCollaborationInviteDto"];
  restageAdChange: components['schemas']["RestageAdChangeRequestDto"];
  restateEvent: components['schemas']["RestateEventDto"];
  restoreWorkflowVersion: never;
  resumeHeldTarget: never;
  resumeProfilePublishing: never;
  resyncPageWebhookSubscription: never;
  retractEvent: never;
  retryPost: components['schemas']["RetryPostDto"];
  retryTrackingSiteInstall: never;
  retweetPost: components['schemas']["TwitterRetweetInputDto"];
  reviewPost: components['schemas']["ReviewPostDto"];
  revokeAdAccountUserInvitation: never;
  revokeApiKey: never;
  revokeBusinessPartner: never;
  revokeConnectedApp: never;
  revokeInvitation: never;
  revokeOAuthToken: components['schemas']["RevokeOAuthTokenDto"];
  revokeOtherSessions: never;
  revokeScimToken: never;
  revokeSession: never;
  rotateSipTrunkCredentials: never;
  rotateTrackingLinkPostbackToken: never;
  rotateTrackingSiteKey: never;
  rsvpCalendarEvent: components['schemas']["RsvpCalendarEventDto"];
  runBusinessAgentConnectorTool: {
    input: string;
  };
  runCommerceCatalogSync: never;
  runGoogleAnalyticsRealtimeReport: components['schemas']["GoogleAnalyticsRealtimeRequestDto"];
  runGoogleAnalyticsReport: components['schemas']["GoogleAnalyticsReportRequestDto"];
  scheduleBroadcast: components['schemas']["ScheduleBroadcastDto"];
  scheduleEmailMessage: components['schemas']["ScheduleEmailMessageRequestDto"];
  searchAdInterests: never;
  searchAdLibrary: never;
  searchAdTargeting: never;
  searchAppleAdsGeoLocations: never;
  searchAvailablePhoneNumbers: never;
  searchAvailableWhatsAppNumbers: never;
  searchConversations: never;
  searchCrmContacts: never;
  searchDiscordGuildMembers: never;
  searchGoogleBusinessLocations: components['schemas']["SearchGoogleBusinessLocationsDto"];
  searchInboxConversations: never;
  searchInstagramAudio: never;
  searchInstagramHashtag: never;
  searchReddit: never;
  searchRedditSubreddits: never;
  searchSocialLocations: never;
  searchTikTokLocations: never;
  searchTweets: never;
  selectCampaignManagerProfile: components['schemas']["CampaignManagerSelectProfileDto"];
  selectFacebookPage: components['schemas']["FacebookPageSelectionRequestDto"];
  selectGoogleAnalyticsProperty: components['schemas']["GoogleAnalyticsSelectPropertyDto"];
  selectGoogleBusinessLocation: components['schemas']["GoogleBusinessSelectLocationCompatibilityDto"];
  selectGoogleSearchConsoleSite: components['schemas']["GoogleSearchConsoleSelectSiteDto"];
  selectInstagramAccount: components['schemas']["InstagramFacebookLoginSelectionRequestDto"];
  selectLinkedInOrganization: components['schemas']["LinkedInOrganizationSelectionRequestDto"];
  selectPinterestBoard: components['schemas']["PinterestBoardSelectionCompleteRequestDto"];
  selectSnapchatProfile: components['schemas']["SnapchatProfileSelectionRequestDto"];
  sendBroadcast: never;
  sendBusinessAgentEvent: {
    description: string;
    payload: string;
    to: string;
    type: string;
  };
  sendBusinessAgentTestMessage: {
    conversationId?: string;
    message: string;
  };
  sendCommerceDraftOrderInvoice: {
    accountId: string;
    customMessage?: string;
    subject?: string;
    to?: string;
  };
  sendConversions: components['schemas']["SendAdConversionsDto"];
  sendDiscordDirectMessage: components['schemas']["DiscordDirectMessageRequestDto"];
  sendEmailDraft: components['schemas']["SendEmailDraftRequestDto"];
  sendEmailMessage: components['schemas']["SendEmailRequestDto"];
  sendEvents: components['schemas']["SendEventsDto"];
  sendGohighlevelPastWonDeals: never;
  sendInboxMessage: components['schemas']["SlackInboxMessageInputDto"];
  sendPrivateReplyToComment: components['schemas']["InboxPrivateReplyInputDto"];
  sendSms: components['schemas']["SendSmsMessageDto"];
  sendTrackingSiteInstallEmail: components['schemas']["SendTrackingSiteInstallEmailDto"];
  sendTypingIndicator: components['schemas']["TelegramInboxTypingRequestDto"];
  sendWebhookTest: never;
  sendWhatsAppConversion: components['schemas']["SendWhatsAppConversionRequestDto"];
  sendWhatsAppFlowMessage: components['schemas']["SendWhatsAppFlowMessageDto"];
  setAiProviderKey: components['schemas']["SetMeAiProviderKeyDto"];
  setBusinessAgentConnectorCredentials: {
    api_key_config: {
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
    kind: "api_key";
  } | {
    kind: "oauth";
    oauth_config: {
      client_id: string;
      client_secret: string;
      scopes_to_request?: string[];
      token_request_content_type?: "application/x-www-form-urlencoded" | "application/json";
      token_url: string;
    };
  } | {
    ca_certificate?: string;
    client_certificate: string;
    client_key: string;
    kind: "certificate";
  };
  setCampaignResultEvents: components['schemas']["CampaignResultEventsRequestDto"];
  setCampaignResultMetric: components['schemas']["CampaignResultMetricRequestDto"];
  setCampaignResultProfit: components['schemas']["CampaignResultProfitRequestDto"];
  setCommentModeration: components['schemas']["YoutubeCommentModerationRequestDto"];
  setCommerceCollectionMetafields: {
    accountId: string;
    metafields: {
      key: string;
      namespace: string;
      type: string;
      value: string;
    }[];
  };
  setCommerceDiscountActive: {
    accountId: string;
    active: boolean;
  };
  setCommercePriceListPrices: {
    accountId: string;
    prices: Array<{
      compareAtPrice?: string | null;
      price: string;
      variantId: string;
    }>;
  };
  setCommerceProductMetafields: {
    accountId: string;
    metafields: {
      key: string;
      namespace: string;
      type: string;
      value: string;
    }[];
  };
  setContactFieldValue: components['schemas']["SetContactFieldValueDto"];
  setConversationThreadControl: components['schemas']["SetThreadControlDto"];
  setCreatorSparkCode: {
    sparkAuthCode: string | null;
  };
  setImessageSubscription: components['schemas']["SetImessageSubscriptionDto"];
  setInstagramIceBreakers: components['schemas']["SetInstagramIceBreakersDto"];
  setMessengerGetStarted: components['schemas']["MessengerGetStartedDto"];
  setMessengerGreeting: components['schemas']["SetMessengerGreetingDto"];
  setMessengerIceBreakers: components['schemas']["SetMessengerIceBreakersDto"];
  setMessengerMenu: components['schemas']["SetFacebookMessengerMenuDto"];
  setPartnershipAdPermission: {
    accountId: string;
    creatorUsername: string;
    revoke?: boolean;
  };
  setPartnershipBoostAccess: {
    accountId: string;
    allowed: boolean;
    brandUsername: string;
    mediaId: string;
  };
  setPostCommentsEnabled: components['schemas']["SetPostCommentsEnabledDto"];
  setRedditDefaultSubreddit: components['schemas']["SetRedditDefaultSubredditDto"];
  setRedditPostFlair: components['schemas']["RedditPostFlairInputDto"];
  setTagNewAds: components['schemas']["TagNewAdsDto"];
  setTelegramCommands: components['schemas']["SetTelegramCommandsDto"];
  setWhatsAppConversationalAutomation: components['schemas']["SetWhatsAppConversationalAutomationDto"];
  setWhatsAppFlowsEncryptionKey: components['schemas']["SetWhatsAppFlowsEncryptionKeyDto"];
  setWhatsappBusinessUsername: components['schemas']["SetWhatsAppUsernameDto"];
  settleCampaignParticipant: {
    amountCents?: number;
    externalReference?: string;
    recordOnly?: boolean;
  };
  shipCampaignSample: {
    trackingUrl?: string;
  };
  shuffleQueue: never;
  startAccountSubscription: never;
  startBusinessAgentEvalRun: {
    evalCaseIds: string[];
  };
  startCreatorConnect: {
    platform: string;
    returnUrl?: string;
  };
  startGohighlevelAudienceSync: {
    audienceName?: string;
    tag: string;
    targets: {
      accountId: string;
      adAccountId: string;
    }[];
  };
  startGoogleAuth: components['schemas']["GoogleAuthStartDto"];
  startGoogleBusinessVerification: components['schemas']["GoogleBusinessVerificationStartInputDto"];
  startMicrosoftAdminConsent: never;
  startSsoLogin: components['schemas']["SsoLoginStartDto"];
  startTwoFactorEnrollment: components['schemas']["StartTwoFactorEnrollmentDto"];
  startWhatsAppCallerIdVerification: components['schemas']["WhatsAppCallerIdVerificationStartRequestDto"];
  stopGohighlevelAudienceSync: never;
  submitCreatorDraft: {
    caption?: string;
    mediaType: "video" | "image";
    mediaUrl: string;
    revisionOf?: string;
  };
  submitCreatorPost: {
    draftId?: string;
    url: string;
  };
  submitFeedback: components['schemas']["SubmitFeedbackDto"];
  submitPhoneNumberKyc: components['schemas']["SubmitWhatsAppNumberKycDto"];
  submitPostForApproval: components['schemas']["SubmitPostForApprovalDto"];
  submitWhatsAppNumberKyc: components['schemas']["SubmitWhatsAppNumberKycDto"];
  suggestInboxReply: components['schemas']["SuggestInboxReplyDto"];
  suspendCampaignParticipant: never;
  syncExternalPosts: components['schemas']["SyncExternalPostsBodyDto"];
  takeOverAutomation: never;
  takeOverWorkflow: never;
  terminateWhatsAppCall: components['schemas']["WhatsAppCallTerminateRequestDto"];
  testAutomation: components['schemas']["AutomationTestRequestDto"];
  testCustomEndpoint: never;
  testOAuthApp: never;
  testWebhook: components['schemas']["CanonicalWebhookTestDto"];
  transferVoiceCall: components['schemas']["TransferVoiceCallDto"];
  trashEmailMessage: never;
  trashFile: never;
  triggerApiCallWorkflow: components['schemas']["TriggerApiCallWorkflowDto"];
  triggerWorkflow: components['schemas']["TriggerWorkflowDto"];
  unblockFacebookUser: never;
  unblockWhatsAppUsers: components['schemas']["WhatsAppBlockUsersRequestDto"];
  undoAdRuleActivity: never;
  undoRetweet: never;
  unenrollContact: never;
  unfollowUser: never;
  unhideInboxComment: never;
  unhideThreadsReply: never;
  unlikeInboxComment: never;
  unlikePost: never;
  unlinkWhatsAppCatalog: never;
  unparkAccounts: components['schemas']["UnparkAccountsRequestDto"];
  unpinDiscordMessage: never;
  unpinInboxComment: never;
  unpinPost: components['schemas']["PinPostDto"];
  unpublishPost: components['schemas']["UnpublishPostDto"];
  unscheduleBlogArticles: components['schemas']["UnscheduleBlogArticlesRequestDto"];
  updateAccount: components['schemas']["UpdateAccountDto"];
  updateAccountCallAssets: components['schemas']["GoogleAccountCallAssetUpdateRequestDto"];
  updateAccountCallouts: components['schemas']["GoogleAccountCalloutUpdateRequestDto"];
  updateAccountGroup: components['schemas']["UpdateAccountGroupDto"];
  updateAccountSitelinks: components['schemas']["GoogleAccountSitelinkUpdateRequestDto"];
  updateAccountStructuredSnippets: components['schemas']["GoogleAccountSnippetUpdateRequestDto"];
  updateAd: components['schemas']["UpdateAdDto"];
  updateAdAccount: components['schemas']["UpdateAdAccountDsaDefaultsDto"];
  updateAdAccountManagerLink: components['schemas']["GoogleManagerLinkUpdateRequestDto"];
  updateAdAudience: components['schemas']["UpdateAdAudienceDto"];
  updateAdCampaign: components['schemas']["UpdateAdCampaignDto"];
  updateAdCampaignStatus: components['schemas']["UpdateAdCampaignStatusDto"];
  updateAdCatalogProduct: {
    accountId: string;
    catalogAccountId?: string;
    product: {
      additionalImageUrls?: string[];
      availability?: "in stock" | "out of stock" | "preorder" | "available for order" | "discontinued" | "pending";
      brand?: string;
      category?: string;
      color?: string;
      condition?: "new" | "refurbished" | "used";
      currency?: string;
      customLabel0?: string;
      customLabel1?: string;
      customLabel2?: string;
      customLabel3?: string;
      customLabel4?: string;
      description?: string;
      gender?: "female" | "male" | "unisex";
      googleProductCategory?: string;
      gtin?: string;
      imageUrl?: string;
      inventory?: number;
      material?: string;
      mpn?: string;
      name?: string;
      pattern?: string;
      price?: number;
      productType?: string;
      salePrice?: number;
      salePriceEndDate?: string;
      salePriceStartDate?: string;
      size?: string;
      url?: string;
      visibility?: "published" | "staging";
    };
  };
  updateAdCatalogProductSet: {
    accountId: string;
    catalogAccountId?: string;
    filter?: Record<string, unknown>;
    name?: string;
  };
  updateAdChange: Record<string, unknown>;
  updateAdConversionDestination: components['schemas']["UpdateAdConversionDestinationRequestDto"];
  updateAdConversionGoals: components['schemas']["GoogleAccountGoalsRequestDto"];
  updateAdCreative: components['schemas']["UpdateAdCreativeDto"];
  updateAdGroupAssets: components['schemas']["GoogleAssetsUpdateRequestDto"];
  updateAdKeyword: components['schemas']["GoogleKeywordUpdateRequestDto"];
  updateAdLabel: components['schemas']["GoogleLabelUpdateRequestDto"];
  updateAdNegativeKeywordList: components['schemas']["GoogleNegativeListRenameRequestDto"];
  updateAdRule: components['schemas']["UpdateAdRuleRequestDto"];
  updateAdSet: components['schemas']["UpdateAdSetDto"];
  updateAdSetStatus: components['schemas']["UpdateAdSetStatusDto"];
  updateAdStatus: components['schemas']["UpdateAdStatusDto"];
  updateAdTrackingTags: components['schemas']["UpdateAdTrackingTagsDto"];
  updateAdvertisingEntity: components['schemas']["AdvertisingPatchDto"];
  updateAiAutomationSettings: components['schemas']["UpdateAiAutomationSettingsDto"];
  updateAiProviderFallback: components['schemas']["UpdateMeAiProviderFallbackDto"];
  updateAppleAdsAdGroup: components['schemas']["AppleAdsAdGroupUpdateRequestDto"];
  updateAppleAdsKeywords: components['schemas']["AppleAdsKeywordsUpdateRequestDto"];
  updateAutoRecharge: components['schemas']["UpdateAutoRechargeDto"];
  updateAutoUpgrade: components['schemas']["UpdateAutoUpgradeDto"];
  updateAutomation: components['schemas']["UpdateAutomationRequestDto"];
  updateAutomationAdAccountControls: components['schemas']["UpdateAutomationAdAccountControlsRequestDto"];
  updateAutomationControls: components['schemas']["UpdateAutomationControlsRequestDto"];
  updateAutomationTemplate: components['schemas']["AutomationTemplateRequestDto"];
  updateBidStrategy: components['schemas']["GoogleBidStrategyUpdateRequestDto"];
  updateBillingDetails: components['schemas']["UpdateBillingDetailsDto"];
  updateBlog: components['schemas']["ShopifyBlogUpdateDto"];
  updateBlogArticle: components['schemas']["ShopifyBlogArticleWriteDto"];
  updateBlueskySettings: components['schemas']["UpdateBlueskySettingsDto"];
  updateBroadcast: components['schemas']["UpdateBroadcastDto"];
  updateBusinessAgentConnector: components['schemas']["BusinessAgentConnectorInput"];
  updateBusinessAgentConnectorTool: components['schemas']["BusinessAgentConnectorToolInput"];
  updateBusinessAgentFaq: components['schemas']["BusinessAgentFaqInput"];
  updateBusinessAgentSettings: components['schemas']["BusinessAgentSettingsInput"];
  updateBusinessAgentSkill: components['schemas']["BusinessAgentSkillInput"];
  updateBusinessAgentUiSkill: components['schemas']["BusinessAgentUiSkillInput"];
  updateBusinessAgentWebsite: components['schemas']["BusinessAgentWebsiteInput"];
  updateCalendarEvent: components['schemas']["UpdateCalendarEventDto"];
  updateCampaignAdSchedule: components['schemas']["GoogleAdScheduleRequestDto"];
  updateCampaignAssets: components['schemas']["GoogleAssetsUpdateRequestDto"];
  updateCampaignConversionGoals: components['schemas']["GoogleCampaignGoalsRequestDto"];
  updateCampaignTargeting: components['schemas']["GoogleTargetingRequestDto"];
  updateChargebeeSettings: components['schemas']["UpdateSalesSettingsRequestDto"];
  updateCommentAutomation: components['schemas']["UpdateCommentAutomationDto"];
  updateCommentLinkTracking: components['schemas']["CommentLinkTrackingDto"];
  updateCommerceCollection: {
    accountId: string;
    descriptionHtml?: string;
    handle?: string;
    image?: {
      altText?: string;
      url: string;
    };
    seo?: {
      description?: string;
      title?: string;
    };
    sortOrder?: "manual" | "best_selling" | "alpha_asc" | "alpha_desc" | "price_asc" | "price_desc" | "created" | "created_desc" | "most_relevant";
    title?: string;
  };
  updateCommerceDiscount: {
    accountId: string;
    amount?: string;
    appliesOnEachItem?: boolean;
    code?: string;
    endsAt?: string | null;
    minimumQuantity?: number | null;
    minimumSubtotal?: string | null;
    oncePerCustomer?: boolean;
    percentage?: number;
    startsAt?: string;
    title?: string;
    usageLimit?: number | null;
  };
  updateCommerceMenu: {
    accountId: string;
    handle?: string;
    items: Array<{
      items?: Array<{
        items?: Array<{
          resourceId?: string;
          title: string;
          type: "frontpage" | "collection" | "collections" | "product" | "catalog" | "page" | "blog" | "article" | "search" | "shop_policy" | "http" | "metaobject" | "customer_account_page";
          url?: string;
        }>;
        resourceId?: string;
        title: string;
        type: "frontpage" | "collection" | "collections" | "product" | "catalog" | "page" | "blog" | "article" | "search" | "shop_policy" | "http" | "metaobject" | "customer_account_page";
        url?: string;
      }>;
      resourceId?: string;
      title: string;
      type: "frontpage" | "collection" | "collections" | "product" | "catalog" | "page" | "blog" | "article" | "search" | "shop_policy" | "http" | "metaobject" | "customer_account_page";
      url?: string;
    }>;
    title: string;
  };
  updateCommerceMetaobject: {
    accountId: string;
    fields: {
      key: string;
      value: string;
    }[];
    handle?: string;
  };
  updateCommerceOrder: {
    accountId: string;
    shippingAddress: {
      city?: string | null;
      company?: string | null;
      countryCode: string;
      firstName?: string | null;
      lastName?: string | null;
      line1?: string | null;
      line2?: string | null;
      phone?: string | null;
      postalCode?: string | null;
      region?: string | null;
    };
  };
  updateCommercePage: {
    accountId: string;
    bodyHtml?: string;
    handle?: string;
    isPublished?: boolean;
    title?: string;
  };
  updateCommerceProduct: {
    accountId: string;
    descriptionHtml?: string;
    handle?: string;
    productType?: string;
    seo?: {
      description?: string;
      title?: string;
    };
    tags?: string[];
    title?: string;
    vendor?: string;
  };
  updateCommerceProductPrices: {
    accountId: string;
    variants: Array<{
      compareAtPrice?: number | string | null;
      id: string;
      price?: number | string;
    }>;
  };
  updateCommerceRedirect: {
    accountId: string;
    path?: string;
    target?: string;
  };
  updateConnectCustomDomain: components['schemas']["UpdateCustomDomainDto"];
  updateConnectWelcomeScreen: components['schemas']["UpdateWelcomeScreenDto"];
  updateContact: components['schemas']["UpdateContactDto"];
  updateContentAsset: components['schemas']["UpdateContentAssetDto"];
  updateContentRetention: components['schemas']["UpdateContentRetentionDto"];
  updateConversionAction: components['schemas']["GoogleConversionActionUpdateRequestDto"];
  updateConversionDestination: components['schemas']["UpdateConversionDestinationRequestDto"];
  updateCreatorCampaign: {
    brandName?: string;
    branding?: {
      brandName?: string;
      logoUrl?: string;
      primaryColor?: string;
      theme?: Record<string, unknown>;
    } | null;
    caps?: {
      maxAccountsPerParticipant?: number;
      maxParticipants?: number;
      maxSubmissionsPerParticipantPerDay?: number;
    };
    contentRules?: string | null;
    creatorPortalUrl?: string | null;
    creatorReturnOrigins?: string[];
    economics?: {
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
    endsAt?: string | null;
    holdDays?: number;
    hostedJoinPage?: boolean;
    joinApproval?: "auto" | "manual";
    maxPostAgeMinutes?: number | null;
    name?: string;
    platforms?: Array<"instagram" | "facebook" | "threads" | "tiktok">;
    requireDraftApproval?: boolean;
    sampleContentDueDays?: number;
    sampleProductIds?: string[];
    settlement?: "none" | "external";
    startsAt?: string | null;
    storeAccountId?: string | null;
    trackingDays?: number;
  };
  updateCrmContact: components['schemas']["UpdateCrmContactDto"];
  updateCrmDeal: components['schemas']["UpdateCrmDealDto"];
  updateCrmSettings: components['schemas']["UpdateCrmSettingsDto"];
  updateCustomConversionGoal: components['schemas']["GoogleCustomGoalUpdateRequestDto"];
  updateCustomField: components['schemas']["UpdateCustomFieldDto"];
  updateDiscordScheduledEvent: components['schemas']["DiscordScheduledEventUpdateRequestDto"];
  updateDiscordSettings: components['schemas']["UpdateDiscordSettingsDto"];
  updateEmailDraft: components['schemas']["UpdateEmailDraftRequestDto"];
  updateEmailMessage: components['schemas']["EmailMessagePatchRequestDto"];
  updateEmailSignature: components['schemas']["UpdateEmailSignatureRequestDto"];
  updateEmailThread: components['schemas']["EmailMessagePatchRequestDto"];
  updateFacebookPage: components['schemas']["UpdateFacebookPageDto"];
  updateFacebookPageImages: components['schemas']["UpdateFacebookPageImagesDto"];
  updateFacebookPageInfo: components['schemas']["UpdateFacebookPageInfoDto"];
  updateFile: components['schemas']["UpdateFileDto"];
  updateForwardingRule: components['schemas']["UpdateForwardingRuleDto"];
  updateGmbLocation: components['schemas']["UpdateGmbLocationDto"];
  updateGohighlevelSettings: components['schemas']["UpdateGohighlevelSettingsDto"];
  updateGoogleAssetGroup: components['schemas']["GoogleAssetGroupUpdateRequestDto"];
  updateGoogleBusinessAttributes: components['schemas']["ZernioGoogleBusinessAttributesUpdateInputDto"];
  updateGoogleBusinessFoodMenus: components['schemas']["GoogleBusinessFoodMenusUpdateInputDto"];
  updateGoogleBusinessLocationDetails: components['schemas']["GoogleBusinessLocationUpdateInputDto"];
  updateGoogleBusinessPlaceAction: components['schemas']["ZernioGoogleBusinessPlaceActionUpdateInputDto"];
  updateGoogleBusinessServices: components['schemas']["ZernioGoogleBusinessServicesUpdateInputDto"];
  updateHubSpotSettings: components['schemas']["UpdateHubSpotSettingsDto"];
  updateImessageGroup: never;
  updateImessageSender: components['schemas']["UpdateImessageSenderDto"];
  updateInboxConversation: components['schemas']["UpdateInboxConversationRequestDto"];
  updateInboxSettings: components['schemas']["UpdateInboxSettingsDto"];
  updateLead: components['schemas']["UpdateLeadRequestDto"];
  updateLinkedInOrganization: components['schemas']["LinkedInOrganizationUpdateRequestDto"];
  updateNotificationSettings: components['schemas']["UpdateNotificationSettingsDto"];
  updateOAuthApp: components['schemas']["UpdateOAuthAppDto"];
  updateOrgConnection: components['schemas']["UpdateOrgConnectionDto"];
  updatePaddleSettings: components['schemas']["UpdateSalesSettingsRequestDto"];
  updatePaymentMethod: components['schemas']["UpdatePaymentMethodDto"];
  updatePinterestBoards: components['schemas']["SetPinterestDefaultBoardDto"];
  updatePost: components['schemas']["PatchPostDto"];
  updatePostMetadata: components['schemas']["YoutubeVideoMetadataUpdateDto"];
  updatePostRecycling: components['schemas']["UpdatePostRecyclingDto"];
  updatePostTemplate: components['schemas']["UpdatePostTemplateDto"];
  updateProduct: {
    descriptionHtml?: string;
    handle?: string;
    productType?: string;
    seo?: {
      description?: string;
      title?: string;
    };
    status?: "active" | "draft" | "archived";
    tags?: string[];
    title?: string;
    variants?: Array<{
      compareAtPrice?: number | string | null;
      id: string;
      price?: number | string;
    }>;
    vendor?: string;
  };
  updateProfile: components['schemas']["UpdateProfileDto"];
  updateQueue: components['schemas']["UpdateQueueDto"];
  updateQueueSlot: components['schemas']["UpdateQueueScheduleRequestDto"];
  updateRedditSubreddits: components['schemas']["SetRedditDefaultSubredditDto"];
  updateRssFeed: components['schemas']["UpdateRssFeedDto"];
  updateSalesforceSettings: components['schemas']["UpdateSalesforceSettingsDto"];
  updateSequence: components['schemas']["UpdateSequenceDto"];
  updateSlackSettings: components['schemas']["UpdateSlackSettingsDto"];
  updateStoreSettings: components['schemas']["UpdateStoreSettingsRequestDto"];
  updateStripeSettings: components['schemas']["UpdateStripeSettingsRequestDto"];
  updateTeamMemberRole: components['schemas']["UpdateMemberRoleDto"];
  updateTrackingLink: components['schemas']["UpdateTrackingLinkDto"];
  updateTrackingSite: components['schemas']["UpdateTrackingSiteDto"];
  updateTrackingTag: components['schemas']["UpdateTrackingTagDto"];
  updateTrackingTagEvent: components['schemas']["TrackingTagEventUpdateRequestDto"];
  updateValueRuleSet: components['schemas']["UpdateAdValueRuleSetDto"];
  updateWebhookSettings: components['schemas']["UpdateWebhookSettingsDto"];
  updateWhatsAppBusinessProfile: components['schemas']["UpdateWhatsAppBusinessProfileDto"];
  updateWhatsAppCalling: components['schemas']["WhatsAppCallingUpdateRequestDto"];
  updateWhatsAppCallingLegacy: components['schemas']["WhatsAppCallingUpdateRequestDto"];
  updateWhatsAppCommerceSettings: components['schemas']["UpdateWhatsAppCommerceSettingsDto"];
  updateWhatsAppDisplayName: components['schemas']["UpdateWhatsAppDisplayNameDto"];
  updateWhatsAppFlow: components['schemas']["UpdateWhatsAppFlowDto"];
  updateWhatsAppGroupChat: components['schemas']["UpdateWhatsAppGroupDto"];
  updateWhatsAppTemplate: components['schemas']["WhatsAppTemplateUpdateRequestDto"];
  updateWhatsAppTemplateById: components['schemas']["WhatsAppTemplateUpdateByIdRequestDto"];
  updateWhopSettings: components['schemas']["UpdateSalesSettingsRequestDto"];
  updateWorkflow: components['schemas']["UpdateWorkflowDto"];
  updateWorkspace: components['schemas']["UpdateWorkspaceDto"];
  updateYoutubeDefaultPlaylist: components['schemas']["SetYoutubeDefaultPlaylistDto"];
  uploadAdImage: components['schemas']["UploadAdImageDto"];
  uploadAdVideo: components['schemas']["UploadAdVideoDto"];
  uploadBusinessAgentFile: components['schemas']["UploadBusinessAgentFileDto"];
  uploadCampaignResults: components['schemas']["UploadCampaignResultsRequestDto"];
  uploadFile: components['schemas']["UploadFileFromUrlDto"];
  uploadMedia: unknown;
  uploadMediaDirect: unknown;
  uploadPhoneNumberKycDocument: unknown;
  uploadWhatsAppFlowJson: components['schemas']["UploadWhatsAppFlowJsonDto"];
  uploadWhatsAppNumberKycDocument: unknown;
  uploadWhatsAppProfilePhoto: components['schemas']["WhatsAppProfilePhotoUrlDto"];
  upsertCommerceMarketingActivity: {
    accountId: string;
    adSpend?: string;
    budget?: {
      amount: string;
      type: "daily" | "lifetime";
    };
    channel: "social" | "search" | "display" | "email" | "referral";
    endedAt?: string;
    previewImageUrl?: string;
    remoteId: string;
    startedAt?: string;
    status: "active" | "inactive" | "paused" | "scheduled";
    tactic: "ad" | "post" | "message" | "newsletter" | "link" | "affiliate" | "retargeting" | "loyalty" | "seo";
    title: string;
    url: string;
    utm?: {
      campaign: string;
      medium: string;
      source: string;
    };
  };
  upsertGoogleBusinessReviewReplyLegacy: components['schemas']["GoogleBusinessReviewReplyInputDto"];
  validateAdAccountAd: components['schemas']["ValidateAdRequestDto"];
  validateAdAccountBoost: components['schemas']["ValidateAdBoostRequestDto"];
  validateAdAccountCampaign: components['schemas']["ValidateAdCampaignRequestDto"];
  validateAdAccountCreative: components['schemas']["ValidateAdCreativeRequestDto"];
  validateAdAccountMessagingAd: components['schemas']["ValidateAdMessagingRequestDto"];
  validateMedia: components['schemas']["ValidateMediaRequestDto"];
  validatePhoneNumberKycAddress: components['schemas']["ValidateWhatsAppNumberKycAddressDto"];
  validatePost: components['schemas']["ValidatePostDto"];
  validatePostJob: components['schemas']["ValidatePostJobBodyDto"];
  validatePostLegacy: components['schemas']["LegacyValidatePostRequestDto"];
  validatePostLength: components['schemas']["ValidatePostLengthRequestDto"];
  validateStoreOrderEdit: components['schemas']["ValidateStoreOrderEditRequestDto"];
  validateStoreOrderRefund: components['schemas']["ValidateStoreOrderRefundRequestDto"];
  validateSubreddit: never;
  validateWhatsAppNumberKycAddress: components['schemas']["ValidateWhatsAppNumberKycAddressDto"];
  verifyConnectCustomDomain: never;
  verifyCredential: never;
  verifyEmail: components['schemas']["VerifyEmailDto"];
  verifyGohighlevelFunnelTracking: {
    url: string;
  };
  verifyOrgConnection: components['schemas']["VerifyOrgConnectionDto"];
  verifySsoDomain: never;
  verifyTrackingSiteHostname: components['schemas']["CheckTrackingSiteHostnameDto"];
  verifyWhatsAppCallerId: components['schemas']["WhatsAppCallerIdVerificationConfirmRequestDto"];
  verifyWhatsAppNumber: components['schemas']["VerifyWhatsAppCodeDto"];
  voteRedditThing: components['schemas']["RedditVoteInputDto"];
  withdrawAdAccountUserInvitationApproval: never;
}

export const OPERATIONS = {
  acceptConversationRequest: {
    method: 'POST',
    path: "/v1/inbox/conversations/{conversationId}/accept",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  acceptInvitation: {
    method: 'POST',
    path: "/v1/team/invitations/accept",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  activateAutomation: {
    method: 'POST',
    path: "/v1/automations/{automationId}/activate",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  activateCreatorCampaign: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/activate",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  activateSequence: {
    method: 'POST',
    path: "/v1/sequences/{sequenceId}/activate",
    pathParams: ["sequenceId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  activateWorkflow: {
    method: 'POST',
    path: "/v1/workflows/{workflowId}/activate",
    pathParams: ["workflowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  addAccountCallAssets: {
    method: 'POST',
    path: "/v1/ads/accounts/call-assets",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addAccountCallouts: {
    method: 'POST',
    path: "/v1/ads/accounts/callouts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addAccountSitelinks: {
    method: 'POST',
    path: "/v1/ads/accounts/sitelinks",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addAccountStructuredSnippets: {
    method: 'POST',
    path: "/v1/ads/accounts/structured-snippets",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addAdConversionAssociations: {
    method: 'POST',
    path: "/v1/ads/conversions/destinations/{destinationId}/associations",
    pathParams: ["destinationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addAdKeywords: {
    method: 'POST',
    path: "/v1/ads/keywords",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addBroadcastRecipients: {
    method: 'POST',
    path: "/v1/broadcasts/{broadcastId}/recipients",
    pathParams: ["broadcastId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addBusinessAgentAllowlistEntry: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/allowlist",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addBusinessAgentWebsite: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/websites",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addCommerceDiscountCodes: {
    method: 'POST',
    path: "/v1/commerce/discounts/{discountId}/codes",
    pathParams: ["discountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addCommerceMarketingEngagement: {
    method: 'POST',
    path: "/v1/commerce/marketing-activities/{remoteId}/engagements",
    pathParams: ["remoteId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addCommerceProductImages: {
    method: 'POST',
    path: "/v1/commerce/products/{productId}/images",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addConversationLabel: {
    method: 'POST',
    path: "/v1/inbox/conversations/{conversationId}/labels",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addConversionAssociations: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/conversion-destinations/{destinationId}/associations",
    pathParams: ["accountId", "destinationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addDiscordMemberRole: {
    method: 'PUT',
    path: "/v1/discord/guilds/{guildId}/members/{userId}/roles/{roleId}",
    pathParams: ["guildId", "roleId", "userId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  addEmailSharedMailbox: {
    method: 'POST',
    path: "/v1/email/shared-mailboxes",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addImessageGroupParticipant: {
    method: 'POST',
    path: "/v1/imessage/groups/{conversationId}/participants",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  addImessageSandboxContact: {
    method: 'POST',
    path: "/v1/imessage/sandbox/contacts",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  addMessageReaction: {
    method: 'POST',
    path: "/v1/inbox/conversations/{conversationId}/messages/{messageId}/reactions",
    pathParams: ["conversationId", "messageId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addOrgConnectionMailbox: {
    method: 'POST',
    path: "/v1/org-connections/{orgConnectionId}/mailboxes",
    pathParams: ["orgConnectionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addTrackingTagSharedAccount: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/shared-accounts",
    pathParams: ["accountId", "tagId"],
    queryParams: ["platform"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addUsersToAdAudience: {
    method: 'POST',
    path: "/v1/ads/audiences/{audienceId}/users",
    pathParams: ["audienceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  addWhatsAppGroupParticipants: {
    method: 'POST',
    path: "/v1/whatsapp/wa-groups/{groupId}/participants",
    pathParams: ["groupId"],
    queryParams: ["accountId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  adjustConversions: {
    method: 'POST',
    path: "/v1/ads/conversions/adjustments",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  applyGoogleRecommendations: {
    method: 'POST',
    path: "/v1/ads/recommendations/apply",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  approveAutomationApproval: {
    method: 'POST',
    path: "/v1/automations/{automationId}/approvals/{approvalId}/approve",
    pathParams: ["approvalId", "automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  approveCampaignDraft: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/drafts/{draftId}/approve",
    pathParams: ["campaignId", "draftId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  approveCampaignParticipant: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/participants/{participantId}/approve",
    pathParams: ["campaignId", "participantId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  approveCampaignSample: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/samples/{sampleId}/approve",
    pathParams: ["campaignId", "sampleId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  approveCampaignSubmission: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/submissions/{submissionId}/approve",
    pathParams: ["campaignId", "submissionId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  approveCliDeviceAuth: {
    method: 'POST',
    path: "/v1/auth/cli/approve",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  approvePartnershipCreator: {
    method: 'POST',
    path: "/v1/ads/partnership-approved-creators",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  approvePost: {
    method: 'POST',
    path: "/v1/posts/{postId}/approve",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  approveShopifyBilling: {
    method: 'POST',
    path: "/v1/billing/shopify/approve",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  approveTeamJoinRequest: {
    method: 'POST',
    path: "/v1/team/join-requests/{requestId}/approve",
    pathParams: ["requestId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  approveWhatsAppGroupJoinRequests: {
    method: 'POST',
    path: "/v1/whatsapp/wa-groups/{groupId}/join-requests",
    pathParams: ["groupId"],
    queryParams: ["accountId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  archiveLeadForm: {
    method: 'DELETE',
    path: "/v1/ads/lead-forms/{formId}",
    pathParams: ["formId"],
    queryParams: ["accountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  askSupportQuestion: {
    method: 'POST',
    path: "/v1/support/runs",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  assignAdAccountUser: {
    method: 'POST',
    path: "/v1/ads/accounts/users",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  assignGoogleBusinessLocation: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-locations/assign",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  assignPageUser: {
    method: 'POST',
    path: "/v1/ads/page-users",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  assignTrackingTagUser: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/users",
    pathParams: ["accountId", "tagId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  attachAdGroupAssets: {
    method: 'POST',
    path: "/v1/ads/ad-sets/{adSetId}/assets",
    pathParams: ["adSetId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  attachAdLabel: {
    method: 'POST',
    path: "/v1/ads/labels/{labelId}/assignments",
    pathParams: ["labelId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  attachCampaignAssets: {
    method: 'POST',
    path: "/v1/ads/campaigns/{campaignId}/assets",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  attachNumberToSipTrunk: {
    method: 'POST',
    path: "/v1/phone-numbers/{id}/sip-trunk",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  auditConversionTracking: {
    method: 'GET',
    path: "/v1/conversion-audit",
    pathParams: [],
    queryParams: ["url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  authorizeConnect: {
    method: 'POST',
    path: "/v1/connect/authorize",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  autocompleteContacts: {
    method: 'GET',
    path: "/v1/contacts/autocomplete",
    pathParams: [],
    queryParams: ["accountId", "limit", "q"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  backtestAutomation: {
    method: 'POST',
    path: "/v1/automations/{automationId}/backtest",
    pathParams: ["automationId"],
    queryParams: ["days"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  backtestAutomationDraft: {
    method: 'POST',
    path: "/v1/automations/backtest",
    pathParams: [],
    queryParams: ["days"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  batchAdCatalogProducts: {
    method: 'POST',
    path: "/v1/ads/catalogs/{catalogId}/products/batch",
    pathParams: ["catalogId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  batchGetGoogleBusinessReviews: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-reviews/batch",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  blockFacebookUser: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/facebook-blocked-users",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  blockWhatsAppUsers: {
    method: 'POST',
    path: "/v1/whatsapp/block-users",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  bookmarkPost: {
    method: 'POST',
    path: "/v1/twitter/bookmark",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  boostPost: {
    method: 'POST',
    path: "/v1/ads/boost",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  browseAdTargeting: {
    method: 'GET',
    path: "/v1/ads/targeting/browse",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "parentNodeId", "selectable", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  bulkCreateContacts: {
    method: 'POST',
    path: "/v1/contacts/bulk",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  bulkDeletePosts: {
    method: 'DELETE',
    path: "/v1/posts/bulk-delete",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  bulkUpdateAdCampaignStatus: {
    method: 'POST',
    path: "/v1/ads/campaigns/bulk-status",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  bulkUploadPosts: {
    method: 'POST',
    path: "/v1/posts/bulk-upload",
    pathParams: [],
    queryParams: ["dryRun"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'unsupported',
  },
  calendarAvailability: {
    method: 'POST',
    path: "/v1/calendar/availability",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  calendarFreeBusy: {
    method: 'POST',
    path: "/v1/calendar/free-busy",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  cancelBroadcast: {
    method: 'POST',
    path: "/v1/broadcasts/{broadcastId}/cancel",
    pathParams: ["broadcastId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  cancelCommerceOrder: {
    method: 'POST',
    path: "/v1/commerce/orders/{orderId}/cancel",
    pathParams: ["orderId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  cancelHeldTarget: {
    method: 'POST',
    path: "/v1/posts/{postId}/targets/{targetId}/held-decisions/{decisionId}/cancel",
    pathParams: ["decisionId", "postId", "targetId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  cancelImessageSender: {
    method: 'DELETE',
    path: "/v1/imessage/senders/{senderId}",
    pathParams: ["senderId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  cancelPendingTargets: {
    method: 'POST',
    path: "/v1/posts/{id}/cancel-pending",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  cancelRfReservation: {
    method: 'DELETE',
    path: "/v1/ads/rf-predictions/{predictionId}",
    pathParams: ["predictionId"],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  cancelScheduledEmail: {
    method: 'DELETE',
    path: "/v1/email/messages/scheduled/{scheduleId}",
    pathParams: ["scheduleId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  cancelTrackingWindow: {
    method: 'DELETE',
    path: "/v1/analytics/tracking/{windowId}",
    pathParams: ["windowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  changeCommerceCollectionChannels: {
    method: 'POST',
    path: "/v1/commerce/collections/{collectionId}/channels",
    pathParams: ["collectionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  changeCommerceCollectionProducts: {
    method: 'POST',
    path: "/v1/commerce/collections/{collectionId}/products",
    pathParams: ["collectionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  changeCommerceInventory: {
    method: 'POST',
    path: "/v1/commerce/products/{productId}/inventory",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  changeCommerceProductChannels: {
    method: 'POST',
    path: "/v1/commerce/products/{productId}/channels",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  changeCommerceProductState: {
    method: 'POST',
    path: "/v1/commerce/products/state",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  changeCommerceProductTags: {
    method: 'POST',
    path: "/v1/commerce/products/tags",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  changePassword: {
    method: 'POST',
    path: "/v1/auth/password",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  checkPartnershipApprovedCreators: {
    method: 'GET',
    path: "/v1/ads/partnership-approved-creators",
    pathParams: [],
    queryParams: ["accountId", "creatorUsernames"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  checkPhoneNumberAvailability: {
    method: 'GET',
    path: "/v1/phone-numbers/availability",
    pathParams: [],
    queryParams: ["country", "numberType", "sms"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  checkTrackingSiteHostname: {
    method: 'POST',
    path: "/v1/tracking-sites/{siteId}/check-hostname",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  checkTrackingSiteProxy: {
    method: 'POST',
    path: "/v1/tracking-sites/{siteId}/proxy-check",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  checkTrackingSiteTag: {
    method: 'POST',
    path: "/v1/tracking-sites/{siteId}/tag-check",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  checkVerification: {
    method: 'POST',
    path: "/v1/verify/verifications/{verificationId}/check",
    pathParams: ["verificationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  checkWhatsAppNumberAvailability: {
    method: 'GET',
    path: "/v1/whatsapp/phone-numbers/availability",
    pathParams: [],
    queryParams: ["country", "numberType", "sms"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  claimShopifyInstall: {
    method: 'POST',
    path: "/v1/connect/shopify/installs/claim",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  clearContactFieldValue: {
    method: 'DELETE',
    path: "/v1/contacts/{contactId}/fields/{slug}",
    pathParams: ["contactId", "slug"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  closeCreatorCampaign: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/close",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  completeConnect: {
    method: 'POST',
    path: "/v1/connect/complete",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  completeGoogleAuth: {
    method: 'GET',
    path: "/v1/auth/google/callback",
    pathParams: [],
    queryParams: ["code", "error", "state"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  completeGoogleBusinessVerification: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-verifications/{verificationId}/complete",
    pathParams: ["accountId", "verificationId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  completeMedia: {
    method: 'POST',
    path: "/v1/media/{id}/complete",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  completeMediaUploadLink: {
    method: 'POST',
    path: "/v1/media/upload-links/complete",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  completeMetaAdsBusinessLogin: {
    method: 'GET',
    path: "/v1/connect/meta-ads/callback",
    pathParams: [],
    queryParams: ["code", "error", "state"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  completePendingConnection: {
    method: 'POST',
    path: "/v1/connect/pending/{id}/complete",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  completeSsoLogin: {
    method: 'GET',
    path: "/v1/auth/sso/callback",
    pathParams: [],
    queryParams: ["code", "state"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  completeTwoFactorLogin: {
    method: 'POST',
    path: "/v1/auth/login/two-factor",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  completeWhatsAppPhoneSelection: {
    method: 'POST',
    path: "/v1/connect/whatsapp/select-phone-number",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  configureTikTokAdsBrandIdentity: {
    method: 'PATCH',
    path: "/v1/connect/tiktok-ads",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  confirmAdChange: {
    method: 'POST',
    path: "/v1/ads/changes/{changeId}/confirm",
    pathParams: ["changeId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  confirmShopifyBilling: {
    method: 'POST',
    path: "/v1/billing/shopify/confirm",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  confirmTwoFactorEnrollment: {
    method: 'POST',
    path: "/v1/auth/two-factor/enrollment/confirm",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectAdRollAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/adroll-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectAds: {
    method: 'GET',
    path: "/v1/connect/{platform}/ads",
    pathParams: ["platform"],
    queryParams: ["loginMode", "profileId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  connectAppLovinAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/applovin-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectAppleAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/apple-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectAttentiveCredentials: {
    method: 'POST',
    path: "/v1/connect/attentive/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectAwinCredentials: {
    method: 'POST',
    path: "/v1/connect/awin/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectBitrix24Credentials: {
    method: 'POST',
    path: "/v1/connect/bitrix24/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectBlueskyCredentials: {
    method: 'POST',
    path: "/v1/connect/bluesky/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectChargebeeCredentials: {
    method: 'POST',
    path: "/v1/connect/chargebee/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectCredentials: {
    method: 'POST',
    path: "/v1/connect/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectCriteoAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/criteo-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectCustomEndpointCredentials: {
    method: 'POST',
    path: "/v1/connect/custom-endpoint/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectDiscordChannel: {
    method: 'POST',
    path: "/v1/connect/discord",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectImpactCredentials: {
    method: 'POST',
    path: "/v1/connect/impact/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectKlaviyoCredentials: {
    method: 'POST',
    path: "/v1/connect/klaviyo/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectKommoCredentials: {
    method: 'POST',
    path: "/v1/connect/kommo/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectLineCredentials: {
    method: 'POST',
    path: "/v1/connect/line/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectMailchimpCredentials: {
    method: 'POST',
    path: "/v1/connect/mailchimp/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectMetaAdsBinding: {
    method: 'POST',
    path: "/v1/ads/connections",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectNextdoorAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/nextdoor-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectOpenAIAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/openai-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectOutbrainAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/outbrain-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectPaddleCredentials: {
    method: 'POST',
    path: "/v1/connect/paddle/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectPipedriveCredentials: {
    method: 'POST',
    path: "/v1/connect/pipedrive/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectQuoraAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/quora-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectShopifyWithToken: {
    method: 'POST',
    path: "/v1/connect/shopify/token",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectSlackChannel: {
    method: 'POST',
    path: "/v1/connect/slack",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectSnapchatAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/snapchat-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectSpotifyAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/spotify-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectTaboolaAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/taboola-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectTradeDeskAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/tradedesk-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectTradeDeskAdsPartner: {
    method: 'POST',
    path: "/v1/connect/tradedesk-ads/partner",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectViberCredentials: {
    method: 'POST',
    path: "/v1/connect/viber/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectWebflowWithSiteToken: {
    method: 'POST',
    path: "/v1/connect/webflow/token",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectWechatCredentials: {
    method: 'POST',
    path: "/v1/connect/wechat/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectWhatsAppCredentials: {
    method: 'POST',
    path: "/v1/connect/whatsapp/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectWhatsAppEmbeddedSignup: {
    method: 'POST',
    path: "/v1/connect/whatsapp/embedded-signup",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectWhopAdsCredentials: {
    method: 'POST',
    path: "/v1/connect/whop-ads/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectWooCommerceCredentials: {
    method: 'POST',
    path: "/v1/connect/woocommerce/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectWordPressWithApplicationPassword: {
    method: 'POST',
    path: "/v1/connect/wordpress/token",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  connectZohoCrmCredentials: {
    method: 'POST',
    path: "/v1/connect/zohocrm/credentials",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  countLeads: {
    method: 'GET',
    path: "/v1/ads/leads/counts",
    pathParams: [],
    queryParams: ["accountId", "campaignId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  createAccountGroup: {
    method: 'POST',
    path: "/v1/account-groups",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdAudience: {
    method: 'POST',
    path: "/v1/ads/audiences",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdCampaign: {
    method: 'POST',
    path: "/v1/ads/campaigns",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdCatalog: {
    method: 'POST',
    path: "/v1/ads/catalogs",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdCatalogFeed: {
    method: 'POST',
    path: "/v1/ads/catalogs/{catalogId}/feeds",
    pathParams: ["catalogId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdCatalogFeedUpload: {
    method: 'POST',
    path: "/v1/ads/catalogs/{catalogId}/feeds/{feedId}/uploads",
    pathParams: ["catalogId", "feedId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdCatalogProduct: {
    method: 'POST',
    path: "/v1/ads/catalogs/{catalogId}/products",
    pathParams: ["catalogId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdCatalogProductSet: {
    method: 'POST',
    path: "/v1/ads/catalogs/{catalogId}/product-sets",
    pathParams: ["catalogId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdConversionDestination: {
    method: 'POST',
    path: "/v1/ads/conversions/destinations",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdCreative: {
    method: 'POST',
    path: "/v1/ads/creatives",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdCustomConversion: {
    method: 'POST',
    path: "/v1/ads/conversions/custom-conversions",
    pathParams: [],
    queryParams: ["platform"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdInsightsReport: {
    method: 'POST',
    path: "/v1/ads/insights/reports",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdLabel: {
    method: 'POST',
    path: "/v1/ads/labels",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdNegativeKeywordList: {
    method: 'POST',
    path: "/v1/ads/accounts/negative-keyword-lists",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdRule: {
    method: 'POST',
    path: "/v1/ads/rules",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAdSet: {
    method: 'POST',
    path: "/v1/ads/ad-sets",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAllowedRedirect: {
    method: 'POST',
    path: "/v1/connect/allowed-redirects",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createApiKey: {
    method: 'POST',
    path: "/v1/api-keys",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAppleAdsAdGroup: {
    method: 'POST',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns/{campaignId}/ad-groups",
    pathParams: ["accountId", "campaignId"],
    queryParams: ["orgId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAppleAdsCampaign: {
    method: 'POST',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns",
    pathParams: ["accountId"],
    queryParams: ["orgId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAppleAdsKeywords: {
    method: 'POST',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns/{campaignId}/ad-groups/{adGroupId}/keywords",
    pathParams: ["accountId", "adGroupId", "campaignId"],
    queryParams: ["orgId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAppleAdsNegativeKeywords: {
    method: 'POST',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns/{campaignId}/ad-groups/{adGroupId}/negative-keywords",
    pathParams: ["accountId", "adGroupId", "campaignId"],
    queryParams: ["orgId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAutomation: {
    method: 'POST',
    path: "/v1/automations",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createAutomationTemplate: {
    method: 'POST',
    path: "/v1/automations/templates",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBalanceHostedTopUp: {
    method: 'POST',
    path: "/v1/balance/topups/hosted",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBalanceTopUp: {
    method: 'POST',
    path: "/v1/balance/topups",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBidStrategy: {
    method: 'POST',
    path: "/v1/ads/bid-strategies",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBillingCheckout: {
    method: 'POST',
    path: "/v1/billing/checkout",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBlog: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/blogs",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBlogArticle: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/blogs/{blogId}/articles",
    pathParams: ["accountId", "blogId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBlogArticleOnBlogs: {
    method: 'POST',
    path: "/v1/blog-articles",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBroadcast: {
    method: 'POST',
    path: "/v1/broadcasts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBroadcastRecipientImport: {
    method: 'POST',
    path: "/v1/broadcasts/{broadcastId}/recipient-imports",
    pathParams: ["broadcastId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBusinessAgentConnector: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/connectors",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBusinessAgentConnectorTool: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}/tools",
    pathParams: ["accountId", "connectorId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBusinessAgentFaq: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/faqs",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBusinessAgentSkill: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/skills",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createBusinessAgentUiSkill: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/ui-skills",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCalendarEvent: {
    method: 'POST',
    path: "/v1/calendar/events",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCallAd: {
    method: 'POST',
    path: "/v1/ads/call",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCampaignAdjustment: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/adjustments",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCampaignInviteLink: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/invite-link",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  createCampaignParticipant: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/participants",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommentAutomation: {
    method: 'POST',
    path: "/v1/comment-automations",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceCatalogSync: {
    method: 'POST',
    path: "/v1/commerce/catalog-syncs",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceCollection: {
    method: 'POST',
    path: "/v1/commerce/collections",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceDiscount: {
    method: 'POST',
    path: "/v1/commerce/discounts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceDraftOrder: {
    method: 'POST',
    path: "/v1/commerce/draft-orders",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceMenu: {
    method: 'POST',
    path: "/v1/commerce/menus",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceMetaobject: {
    method: 'POST',
    path: "/v1/commerce/metaobjects",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceOrderEdit: {
    method: 'POST',
    path: "/v1/commerce/orders/{orderId}/edits",
    pathParams: ["orderId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommercePage: {
    method: 'POST',
    path: "/v1/commerce/pages",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceProduct: {
    method: 'POST',
    path: "/v1/commerce/products",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceProductOptions: {
    method: 'POST',
    path: "/v1/commerce/products/{productId}/options",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceProductVariants: {
    method: 'POST',
    path: "/v1/commerce/products/{productId}/variants",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceRedirect: {
    method: 'POST',
    path: "/v1/commerce/redirects",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCommerceRefund: {
    method: 'POST',
    path: "/v1/commerce/orders/{orderId}/refunds",
    pathParams: ["orderId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createConnectCustomDomain: {
    method: 'POST',
    path: "/v1/connect/custom-domains",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createContact: {
    method: 'POST',
    path: "/v1/contacts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createContentAsset: {
    method: 'POST',
    path: "/v1/assets",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createConversionAction: {
    method: 'POST',
    path: "/v1/ads/conversions/actions",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createConversionAuditMonitor: {
    method: 'POST',
    path: "/v1/conversion-audit/monitors",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createConversionDestination: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/conversion-destinations",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCreatorCampaign: {
    method: 'POST',
    path: "/v1/creator-campaigns",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCrmActivity: {
    method: 'POST',
    path: "/v1/crm/{accountId}/contacts/{contactId}/activities",
    pathParams: ["accountId", "contactId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCrmContact: {
    method: 'POST',
    path: "/v1/crm/{accountId}/contacts",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCtwaAd: {
    method: 'POST',
    path: "/v1/ads/ctwa",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCustomConversion: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/custom-conversions",
    pathParams: ["accountId"],
    queryParams: ["platform"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCustomConversionGoal: {
    method: 'POST',
    path: "/v1/ads/conversions/custom-goals",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createCustomField: {
    method: 'POST',
    path: "/v1/custom-fields",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createDiscordGuildRole: {
    method: 'POST',
    path: "/v1/discord/guilds/{guildId}/roles",
    pathParams: ["guildId"],
    queryParams: ["accountId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createDiscordScheduledEvent: {
    method: 'POST',
    path: "/v1/discord/guilds/{guildId}/events",
    pathParams: ["guildId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createDiscordThread: {
    method: 'POST',
    path: "/v1/discord/channels/{channelId}/threads",
    pathParams: ["channelId"],
    queryParams: ["accountId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createEmailDraft: {
    method: 'POST',
    path: "/v1/email/drafts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createEmailLabel: {
    method: 'POST',
    path: "/v1/email/labels",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createEmailSignature: {
    method: 'POST',
    path: "/v1/email/signatures",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createEventDestination: {
    method: 'POST',
    path: "/v1/events/destinations",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createFacebookDataset: {
    method: 'POST',
    path: "/v1/facebook/dataset",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createFilePickerSession: {
    method: 'POST',
    path: "/v1/files/picker-sessions",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createFolder: {
    method: 'POST',
    path: "/v1/files/folders",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createForwardingRule: {
    method: 'POST',
    path: "/v1/events/forwarding-rules",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createGoogleAssetGroup: {
    method: 'POST',
    path: "/v1/ads/campaigns/{campaignId}/asset-groups",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createGoogleBusinessLocation: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-locations",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createGoogleBusinessMedia: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-media",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createGoogleBusinessPlaceAction: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-place-actions",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createGoogleOrgConnection: {
    method: 'POST',
    path: "/v1/connect/google/org",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createHighDemandPeriod: {
    method: 'POST',
    path: "/v1/ads/high-demand-periods",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createImapAccount: {
    method: 'POST',
    path: "/v1/email/imap/accounts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createImessageGroup: {
    method: 'POST',
    path: "/v1/imessage/groups",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  createImessageOptInLink: {
    method: 'POST',
    path: "/v1/imessage/senders/{senderId}/opt-in-links",
    pathParams: ["senderId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createInboxConversation: {
    method: 'POST',
    path: "/v1/inbox/conversations",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createInboxLabel: {
    method: 'POST',
    path: "/v1/inbox/labels",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createInvitation: {
    method: 'POST',
    path: "/v1/team/invitations",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createInviteToken: {
    method: 'POST',
    path: "/v1/invite/tokens",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createLead: {
    method: 'POST',
    path: "/v1/leads",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createLeadForm: {
    method: 'POST',
    path: "/v1/ads/lead-forms",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createMediaUploadLink: {
    method: 'POST',
    path: "/v1/media/upload-links",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  createMessagingAd: {
    method: 'POST',
    path: "/v1/ads/messaging",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createMetaCreativeTest: {
    method: 'POST',
    path: "/v1/ads/creative-tests",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createMicrosoftOrgConnection: {
    method: 'POST',
    path: "/v1/connect/microsoft/org",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createOAuthApp: {
    method: 'POST',
    path: "/v1/connect/oauth-apps",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createPartnershipAdCode: {
    method: 'POST',
    path: "/v1/ads/partnership-ad-codes",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createPhoneNumberKycLink: {
    method: 'POST',
    path: "/v1/phone-numbers/kyc/share",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createPinterestBoard: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/pinterest-boards",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createPlatformInvite: {
    method: 'POST',
    path: "/v1/platform-invites",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createPost: {
    method: 'POST',
    path: "/v1/posts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createPostTemplate: {
    method: 'POST',
    path: "/v1/post-templates",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createPostsBulk: {
    method: 'POST',
    path: "/v1/posts/bulk",
    pathParams: [],
    queryParams: ["dryRun"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'unsupported',
  },
  createProfile: {
    method: 'POST',
    path: "/v1/profiles",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createQueue: {
    method: 'POST',
    path: "/v1/queues",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createQueueSlot: {
    method: 'POST',
    path: "/v1/queue/slots",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createRfPrediction: {
    method: 'POST',
    path: "/v1/ads/rf-predictions",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createRssFeed: {
    method: 'POST',
    path: "/v1/rss-feeds",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createScimToken: {
    method: 'POST',
    path: "/v1/sso/scim-tokens",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  createScimUser: {
    method: 'POST',
    path: "/v1/scim/v2/Users",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createSequence: {
    method: 'POST',
    path: "/v1/sequences",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createSharedBudget: {
    method: 'POST',
    path: "/v1/ads/shared-budgets",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createSipTrunk: {
    method: 'POST',
    path: "/v1/phone-numbers/sip-trunks",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createSmsBrand: {
    method: 'POST',
    path: "/v1/sms/brands",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createSmsCampaign: {
    method: 'POST',
    path: "/v1/sms/campaigns",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createSmsOptOut: {
    method: 'POST',
    path: "/v1/sms/opt-outs",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createSmsSenderId: {
    method: 'POST',
    path: "/v1/sms/sender-ids",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createStandaloneAd: {
    method: 'POST',
    path: "/v1/ads/create",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createTestLead: {
    method: 'POST',
    path: "/v1/ads/lead-forms/{formId}/test-leads",
    pathParams: ["formId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createTrackingAgenticOrder: {
    method: 'POST',
    path: "/v1/tracking/agentic-orders",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createTrackingLink: {
    method: 'POST',
    path: "/v1/tracking-links",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createTrackingSite: {
    method: 'POST',
    path: "/v1/tracking-sites",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createTrackingTag: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/tracking-tags",
    pathParams: ["accountId"],
    queryParams: ["platform"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createTrackingTagEvent: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/events",
    pathParams: ["accountId", "tagId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createValueRuleSet: {
    method: 'POST',
    path: "/v1/ads/value-rule-sets",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createVerification: {
    method: 'POST',
    path: "/v1/verify/verifications",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createVoiceCall: {
    method: 'POST',
    path: "/v1/voice/calls",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createWebhookEndpoint: {
    method: 'POST',
    path: "/v1/webhooks",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
    apiKeyScope: 'full-profile-coverage',
  },
  createWebhookSettings: {
    method: 'POST',
    path: "/v1/webhooks/settings",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
    apiKeyScope: 'full-profile-coverage',
  },
  createWhatsAppDataset: {
    method: 'POST',
    path: "/v1/whatsapp/dataset",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createWhatsAppFlow: {
    method: 'POST',
    path: "/v1/whatsapp/flows",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createWhatsAppGroupChat: {
    method: 'POST',
    path: "/v1/whatsapp/wa-groups",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createWhatsAppGroupInviteLink: {
    method: 'POST',
    path: "/v1/whatsapp/wa-groups/{groupId}/invite-link",
    pathParams: ["groupId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  createWhatsAppNumberKycLink: {
    method: 'POST',
    path: "/v1/whatsapp/phone-numbers/kyc/share",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createWhatsAppSandboxSession: {
    method: 'POST',
    path: "/v1/whatsapp/sandbox/sessions",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createWhatsAppTemplate: {
    method: 'POST',
    path: "/v1/whatsapp/templates",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createWorkflow: {
    method: 'POST',
    path: "/v1/workflows",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createWorkspaceApiKey: {
    method: 'POST',
    path: "/v1/workspaces/{workspaceId}/api-keys",
    pathParams: ["workspaceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  createYoutubePlaylist: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/youtube-playlists",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  crosspostDiscordMessage: {
    method: 'POST',
    path: "/v1/discord/channels/{channelId}/messages/{messageId}/crosspost",
    pathParams: ["channelId", "messageId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deactivateTeam: {
    method: 'POST',
    path: "/v1/team/deactivation",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  decideThreadsPendingReply: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/threads-replies/{replyId}/approval",
    pathParams: ["accountId", "replyId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  declareEmailSendAs: {
    method: 'POST',
    path: "/v1/email/send-as",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  declineCampaignSample: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/samples/{sampleId}/decline",
    pathParams: ["campaignId", "sampleId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  declineTeamJoinRequest: {
    method: 'POST',
    path: "/v1/team/join-requests/{requestId}/decline",
    pathParams: ["requestId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAccount: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAccountGroup: {
    method: 'DELETE',
    path: "/v1/account-groups/{groupId}",
    pathParams: ["groupId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAd: {
    method: 'DELETE',
    path: "/v1/ads/{adId}",
    pathParams: ["adId"],
    queryParams: ["platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdAudience: {
    method: 'DELETE',
    path: "/v1/ads/audiences/{audienceId}",
    pathParams: ["audienceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  deleteAdCampaign: {
    method: 'DELETE',
    path: "/v1/ads/campaigns/{campaignId}",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  deleteAdCatalog: {
    method: 'DELETE',
    path: "/v1/ads/catalogs/{catalogId}",
    pathParams: ["catalogId"],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdCatalogProduct: {
    method: 'DELETE',
    path: "/v1/ads/catalogs/{catalogId}/products/{productId}",
    pathParams: ["catalogId", "productId"],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdCatalogProductSet: {
    method: 'DELETE',
    path: "/v1/ads/catalogs/{catalogId}/product-sets/{productSetId}",
    pathParams: ["catalogId", "productSetId"],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdComment: {
    method: 'DELETE',
    path: "/v1/ads/{adId}/comments/{commentId}",
    pathParams: ["adId", "commentId"],
    queryParams: ["accountId", "since", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdConversionDestination: {
    method: 'DELETE',
    path: "/v1/ads/conversions/destinations/{destinationId}",
    pathParams: ["destinationId"],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdCreative: {
    method: 'DELETE',
    path: "/v1/ads/creatives/{creativeId}",
    pathParams: ["creativeId"],
    queryParams: ["accountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdNegativeKeywordList: {
    method: 'DELETE',
    path: "/v1/ads/accounts/negative-keyword-lists/{listId}",
    pathParams: ["listId"],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdRule: {
    method: 'DELETE',
    path: "/v1/ads/rules/{ruleId}",
    pathParams: ["ruleId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdSet: {
    method: 'DELETE',
    path: "/v1/ads/ad-sets/{adSetId}",
    pathParams: ["adSetId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAdVideo: {
    method: 'DELETE',
    path: "/v1/ads/videos/{videoId}",
    pathParams: ["videoId"],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAiProviderCredential: {
    method: 'DELETE',
    path: "/v1/ai-providers/{provider}",
    pathParams: ["provider"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAiProviderKey: {
    method: 'DELETE',
    path: "/v1/me/ai-providers/{provider}",
    pathParams: ["provider"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAllowedRedirect: {
    method: 'DELETE',
    path: "/v1/connect/allowed-redirects",
    pathParams: [],
    queryParams: ["redirectUri"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteApiKey: {
    method: 'DELETE',
    path: "/v1/api-keys/{keyId}",
    pathParams: ["keyId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAutomation: {
    method: 'DELETE',
    path: "/v1/automations/{automationId}",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteAutomationTemplate: {
    method: 'DELETE',
    path: "/v1/automations/templates/{templateId}",
    pathParams: ["templateId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBlog: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/blogs/{blogId}",
    pathParams: ["accountId", "blogId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBlogArticle: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/blogs/{blogId}/articles/{articleId}",
    pathParams: ["accountId", "articleId", "blogId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBroadcast: {
    method: 'DELETE',
    path: "/v1/broadcasts/{broadcastId}",
    pathParams: ["broadcastId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBusinessAgentConnector: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}",
    pathParams: ["accountId", "connectorId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBusinessAgentConnectorTool: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}/tools/{toolId}",
    pathParams: ["accountId", "connectorId", "toolId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBusinessAgentFaq: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-agent/faqs/{faqId}",
    pathParams: ["accountId", "faqId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBusinessAgentFile: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-agent/files/{fileId}",
    pathParams: ["accountId", "fileId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBusinessAgentSkill: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-agent/skills/{skillId}",
    pathParams: ["accountId", "skillId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBusinessAgentUiSkill: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-agent/ui-skills/{uiSkillId}",
    pathParams: ["accountId", "uiSkillId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteBusinessAgentWebsite: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-agent/websites/{websiteId}",
    pathParams: ["accountId", "websiteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCalendarEvent: {
    method: 'DELETE',
    path: "/v1/calendar/events/{eventId}",
    pathParams: ["eventId"],
    queryParams: ["accountId", "calendarId", "notifyParticipants"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCampaignResultMetric: {
    method: 'DELETE',
    path: "/v1/ads/campaign-results/metrics/{key}",
    pathParams: ["key"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommentAutomation: {
    method: 'DELETE',
    path: "/v1/comment-automations/{automationId}",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceCatalogSync: {
    method: 'DELETE',
    path: "/v1/commerce/catalog-syncs/{syncId}",
    pathParams: ["syncId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceCollection: {
    method: 'DELETE',
    path: "/v1/commerce/collections/{collectionId}",
    pathParams: ["collectionId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceCollectionMetafields: {
    method: 'DELETE',
    path: "/v1/commerce/collections/{collectionId}/metafields",
    pathParams: ["collectionId"],
    queryParams: ["accountId", "keys"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceDiscount: {
    method: 'DELETE',
    path: "/v1/commerce/discounts/{discountId}",
    pathParams: ["discountId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceMarketingActivity: {
    method: 'DELETE',
    path: "/v1/commerce/marketing-activities/{remoteId}",
    pathParams: ["remoteId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceMenu: {
    method: 'DELETE',
    path: "/v1/commerce/menus/{menuId}",
    pathParams: ["menuId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceMetaobject: {
    method: 'DELETE',
    path: "/v1/commerce/metaobjects/{metaobjectId}",
    pathParams: ["metaobjectId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommercePage: {
    method: 'DELETE',
    path: "/v1/commerce/pages/{pageId}",
    pathParams: ["pageId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommercePriceListPrices: {
    method: 'DELETE',
    path: "/v1/commerce/price-lists/{priceListId}/prices",
    pathParams: ["priceListId"],
    queryParams: ["accountId", "variantIds"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceProductMetafields: {
    method: 'DELETE',
    path: "/v1/commerce/products/{productId}/metafields",
    pathParams: ["productId"],
    queryParams: ["accountId", "keys"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceProductOptions: {
    method: 'DELETE',
    path: "/v1/commerce/products/{productId}/options",
    pathParams: ["productId"],
    queryParams: ["accountId", "names"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceProductVariants: {
    method: 'DELETE',
    path: "/v1/commerce/products/{productId}/variants",
    pathParams: ["productId"],
    queryParams: ["accountId", "variantIds"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCommerceRedirect: {
    method: 'DELETE',
    path: "/v1/commerce/redirects/{redirectId}",
    pathParams: ["redirectId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteConnectCustomDomain: {
    method: 'DELETE',
    path: "/v1/connect/custom-domains/{domainId}",
    pathParams: ["domainId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteConnectionInvite: {
    method: 'DELETE',
    path: "/v1/connections/invites/{inviteId}",
    pathParams: ["inviteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteContact: {
    method: 'DELETE',
    path: "/v1/contacts/{contactId}",
    pathParams: ["contactId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteContentAsset: {
    method: 'DELETE',
    path: "/v1/assets/{assetId}",
    pathParams: ["assetId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteConversionAuditMonitor: {
    method: 'DELETE',
    path: "/v1/conversion-audit/monitors/{monitorId}",
    pathParams: ["monitorId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteConversionDestination: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/conversion-destinations/{destinationId}",
    pathParams: ["accountId", "destinationId"],
    queryParams: ["adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteCustomField: {
    method: 'DELETE',
    path: "/v1/custom-fields/{fieldId}",
    pathParams: ["fieldId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteDiscordGuildRole: {
    method: 'DELETE',
    path: "/v1/discord/guilds/{guildId}/roles/{roleId}",
    pathParams: ["guildId", "roleId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteDiscordMessage: {
    method: 'DELETE',
    path: "/v1/discord/channels/{channelId}/messages/{messageId}",
    pathParams: ["channelId", "messageId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteDiscordScheduledEvent: {
    method: 'DELETE',
    path: "/v1/discord/guilds/{guildId}/events/{eventId}",
    pathParams: ["eventId", "guildId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteEmailDraft: {
    method: 'DELETE',
    path: "/v1/email/drafts/{draftId}",
    pathParams: ["draftId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteEmailLabel: {
    method: 'DELETE',
    path: "/v1/email/labels/{labelId}",
    pathParams: ["labelId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteEmailSendAs: {
    method: 'DELETE',
    path: "/v1/email/send-as/{email}",
    pathParams: ["email"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteEmailSignature: {
    method: 'DELETE',
    path: "/v1/email/signatures/{signatureId}",
    pathParams: ["signatureId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteEventDestination: {
    method: 'DELETE',
    path: "/v1/events/destinations/{destinationId}",
    pathParams: ["destinationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteForwardingRule: {
    method: 'DELETE',
    path: "/v1/events/forwarding-rules/{ruleId}",
    pathParams: ["ruleId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteGoogleBusinessMedia: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/gmb-media",
    pathParams: ["accountId"],
    queryParams: ["locationId", "mediaId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteGoogleBusinessPlaceAction: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/gmb-place-actions",
    pathParams: ["accountId"],
    queryParams: ["locationId", "name"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteGoogleBusinessReviewReply: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/gmb-reviews/{reviewId}/reply",
    pathParams: ["accountId", "reviewId"],
    queryParams: ["locationId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteGoogleBusinessReviewReplyLegacy: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/google-business-reviews/{reviewId}/reply",
    pathParams: ["accountId", "reviewId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteInboxComment: {
    method: 'DELETE',
    path: "/v1/inbox/comments/{postId}",
    pathParams: ["postId"],
    queryParams: ["accountId", "commentId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteInboxConversation: {
    method: 'DELETE',
    path: "/v1/inbox/conversations/{conversationId}",
    pathParams: ["conversationId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteInboxLabel: {
    method: 'DELETE',
    path: "/v1/inbox/labels/{labelId}",
    pathParams: ["labelId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteInboxMessage: {
    method: 'DELETE',
    path: "/v1/inbox/conversations/{conversationId}/messages/{messageId}",
    pathParams: ["conversationId", "messageId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteInboxReviewReply: {
    method: 'DELETE',
    path: "/v1/inbox/reviews/{reviewId}/reply",
    pathParams: ["reviewId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  deleteInstagramIceBreakers: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/instagram-ice-breakers",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteLead: {
    method: 'DELETE',
    path: "/v1/ads/leads/{id}",
    pathParams: ["id"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteMedia: {
    method: 'DELETE',
    path: "/v1/media/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteMessengerGetStarted: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/messenger-get-started",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteMessengerGreeting: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/messenger-greeting",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteMessengerIceBreakers: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/messenger-ice-breakers",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteMessengerMenu: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/messenger-menu",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteOAuthApp: {
    method: 'DELETE',
    path: "/v1/connect/oauth-apps/{appId}",
    pathParams: ["appId"],
    queryParams: ["confirm"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteOAuthClient: {
    method: 'DELETE',
    path: "/oauth/register/{clientId}",
    pathParams: ["clientId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteOrgConnection: {
    method: 'DELETE',
    path: "/v1/org-connections/{orgConnectionId}",
    pathParams: ["orgConnectionId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deletePartnershipAdCode: {
    method: 'DELETE',
    path: "/v1/ads/partnership-ad-codes",
    pathParams: [],
    queryParams: ["accountId", "mediaId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deletePaymentMethod: {
    method: 'DELETE',
    path: "/v1/billing/payment-methods/{paymentMethodId}",
    pathParams: ["paymentMethodId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deletePost: {
    method: 'DELETE',
    path: "/v1/posts/{postId}",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deletePostRecycling: {
    method: 'DELETE',
    path: "/v1/posts/{postId}/recycling",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deletePostTemplate: {
    method: 'DELETE',
    path: "/v1/post-templates/{templateId}",
    pathParams: ["templateId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteProfile: {
    method: 'DELETE',
    path: "/v1/profiles/{profileId}",
    pathParams: ["profileId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteQueue: {
    method: 'DELETE',
    path: "/v1/queues/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteQueueSlot: {
    method: 'DELETE',
    path: "/v1/queue/slots",
    pathParams: [],
    queryParams: ["profileId", "queueId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteQueues: {
    method: 'DELETE',
    path: "/v1/profiles/{profileId}/queues",
    pathParams: ["profileId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteRssFeed: {
    method: 'DELETE',
    path: "/v1/rss-feeds/{feedId}",
    pathParams: ["feedId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteScimUser: {
    method: 'DELETE',
    path: "/v1/scim/v2/Users/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteSequence: {
    method: 'DELETE',
    path: "/v1/sequences/{sequenceId}",
    pathParams: ["sequenceId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteSipTrunk: {
    method: 'DELETE',
    path: "/v1/phone-numbers/sip-trunks/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteSmsOptOut: {
    method: 'DELETE',
    path: "/v1/sms/opt-outs",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  deleteSmsSenderId: {
    method: 'DELETE',
    path: "/v1/sms/sender-ids/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteSsoConnection: {
    method: 'DELETE',
    path: "/v1/sso",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteTelegramCommands: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/telegram-commands",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteTestLead: {
    method: 'DELETE',
    path: "/v1/ads/lead-forms/{formId}/test-leads",
    pathParams: ["formId"],
    queryParams: ["accountId", "leadId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteTrackingLink: {
    method: 'DELETE',
    path: "/v1/tracking-links/{linkId}",
    pathParams: ["linkId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteTrackingSite: {
    method: 'DELETE',
    path: "/v1/tracking-sites/{siteId}",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteTrackingTagEvent: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/events/{eventId}",
    pathParams: ["accountId", "eventId", "tagId"],
    queryParams: ["adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteValueRuleSet: {
    method: 'DELETE',
    path: "/v1/ads/value-rule-sets/{valueRuleSetId}",
    pathParams: ["valueRuleSetId"],
    queryParams: ["accountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteWebhookEndpoint: {
    method: 'DELETE',
    path: "/v1/webhooks/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  deleteWebhookSettings: {
    method: 'DELETE',
    path: "/v1/webhooks/settings",
    pathParams: [],
    queryParams: ["id", "webhookId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  deleteWhatsAppConversationalAutomation: {
    method: 'DELETE',
    path: "/v1/whatsapp/conversational-automation",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteWhatsAppFlow: {
    method: 'DELETE',
    path: "/v1/whatsapp/flows/{flowId}",
    pathParams: ["flowId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteWhatsAppGroupChat: {
    method: 'DELETE',
    path: "/v1/whatsapp/wa-groups/{groupId}",
    pathParams: ["groupId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteWhatsAppSandboxSession: {
    method: 'DELETE',
    path: "/v1/whatsapp/sandbox/sessions/{sessionId}",
    pathParams: ["sessionId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteWhatsAppTemplate: {
    method: 'DELETE',
    path: "/v1/whatsapp/templates/{templateName}",
    pathParams: ["templateName"],
    queryParams: ["accountId", "language", "templateId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteWhatsAppTemplateById: {
    method: 'DELETE',
    path: "/v1/whatsapp/templates/id/{templateId}",
    pathParams: ["templateId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  deleteWhatsappBusinessUsername: {
    method: 'DELETE',
    path: "/v1/whatsapp/business-profile/username",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  deleteWorkflow: {
    method: 'DELETE',
    path: "/v1/workflows/{workflowId}",
    pathParams: ["workflowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  denyCampaignParticipant: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/participants/{participantId}/deny",
    pathParams: ["campaignId", "participantId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  denyCliDeviceAuth: {
    method: 'POST',
    path: "/v1/auth/cli/deny",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  deprecateWhatsAppFlow: {
    method: 'POST',
    path: "/v1/whatsapp/flows/{flowId}/deprecate",
    pathParams: ["flowId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  detachAdLabel: {
    method: 'DELETE',
    path: "/v1/ads/labels/{labelId}/assignments",
    pathParams: ["labelId"],
    queryParams: ["accountId", "adAccountId", "adIds", "adSetIds", "campaignIds", "customerId", "keywordIds"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  detachNumberFromSipTrunk: {
    method: 'DELETE',
    path: "/v1/phone-numbers/{id}/sip-trunk",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  disableTwoFactor: {
    method: 'POST',
    path: "/v1/auth/two-factor/disable",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  disableWhatsAppCalling: {
    method: 'DELETE',
    path: "/v1/phone-numbers/{id}/whatsapp/calling",
    pathParams: ["id"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  disableWhatsAppCallingLegacy: {
    method: 'DELETE',
    path: "/v1/whatsapp/phone-numbers/{id}/calling",
    pathParams: ["id"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  discardAdChange: {
    method: 'DELETE',
    path: "/v1/ads/changes/{changeId}",
    pathParams: ["changeId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  disconnectAccount: {
    method: 'POST',
    path: "/v1/accounts/{id}/actions/disconnect",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  disconnectMetaAdsBinding: {
    method: 'DELETE',
    path: "/v1/ads/connections/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  discoverImapSettings: {
    method: 'POST',
    path: "/v1/email/imap/discover",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  dismissAdsAlert: {
    method: 'POST',
    path: "/v1/ads/alerts/{alertId}/dismiss",
    pathParams: ["alertId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  dismissGoogleRecommendations: {
    method: 'POST',
    path: "/v1/ads/recommendations/dismiss",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  downloadEmailAttachment: {
    method: 'GET',
    path: "/v1/email/attachments/{attachmentId}",
    pathParams: ["attachmentId"],
    queryParams: ["accountId", "messageId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  downloadFile: {
    method: 'GET',
    path: "/v1/files/{fileId}/download",
    pathParams: ["fileId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  duplicateAd: {
    method: 'POST',
    path: "/v1/ads/{adId}/duplicate",
    pathParams: ["adId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  duplicateAdCampaign: {
    method: 'POST',
    path: "/v1/ads/campaigns/{campaignId}/duplicate",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  duplicateAdSet: {
    method: 'POST',
    path: "/v1/ads/ad-sets/{adSetId}/duplicate",
    pathParams: ["adSetId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  duplicateCommerceProduct: {
    method: 'POST',
    path: "/v1/commerce/products/{productId}/duplicate",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  duplicateWorkflow: {
    method: 'POST',
    path: "/v1/workflows/{workflowId}/duplicate",
    pathParams: ["workflowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  editAdNegativeKeywordListKeywords: {
    method: 'PATCH',
    path: "/v1/ads/accounts/negative-keyword-lists/{listId}/keywords",
    pathParams: ["listId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  editCampaignNegativeKeywordLists: {
    method: 'PATCH',
    path: "/v1/ads/campaigns/{campaignId}/negative-keyword-lists",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  editCampaignNegativeKeywords: {
    method: 'PATCH',
    path: "/v1/ads/campaigns/{campaignId}/negative-keywords",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  editDiscordGuildRole: {
    method: 'PATCH',
    path: "/v1/discord/guilds/{guildId}/roles/{roleId}",
    pathParams: ["guildId", "roleId"],
    queryParams: ["accountId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  editGoogleAssetGroupAssets: {
    method: 'POST',
    path: "/v1/ads/campaigns/{campaignId}/asset-groups/{assetGroupId}/assets",
    pathParams: ["assetGroupId", "campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  editInboxComment: {
    method: 'PATCH',
    path: "/v1/inbox/comments/{postId}/{commentId}",
    pathParams: ["commentId", "postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  editInboxMessage: {
    method: 'PATCH',
    path: "/v1/inbox/conversations/{conversationId}/messages/{messageId}",
    pathParams: ["conversationId", "messageId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  editPost: {
    method: 'POST',
    path: "/v1/posts/{postId}/edit",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  enableWhatsAppCalling: {
    method: 'POST',
    path: "/v1/phone-numbers/{id}/whatsapp/calling",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  enableWhatsAppCallingLegacy: {
    method: 'POST',
    path: "/v1/whatsapp/phone-numbers/{id}/calling",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  endVoiceCall: {
    method: 'POST',
    path: "/v1/voice/calls/{id}/end",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  enrollContacts: {
    method: 'POST',
    path: "/v1/sequences/{sequenceId}/enroll",
    pathParams: ["sequenceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  estimateAdReach: {
    method: 'POST',
    path: "/v1/ads/targeting/reach-estimate",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  exchangeGoogleAuth: {
    method: 'POST',
    path: "/v1/auth/google/exchange",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  exchangeOAuthToken: {
    method: 'POST',
    path: "/oauth/token",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  exchangeSsoLogin: {
    method: 'POST',
    path: "/v1/auth/sso/exchange",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  exportLogs: {
    method: 'GET',
    path: "/v1/logs/export",
    pathParams: [],
    queryParams: ["accountId", "account_id", "apiKeyId", "api_key_id", "days", "errorCode", "format", "from", "method", "platform", "profileId", "requestId", "request_id", "route", "source", "status", "statusCode", "status_code", "to", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  fetchGoogleBusinessVerificationOptions: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-verifications/options",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  fetchMetaAdById: {
    method: 'POST',
    path: "/v1/ads/meta-fetch",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  followUser: {
    method: 'POST',
    path: "/v1/twitter/follow",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  forgotPassword: {
    method: 'POST',
    path: "/v1/auth/forgot-password",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  forwardEmailMessage: {
    method: 'POST',
    path: "/v1/email/messages/{messageId}/forward",
    pathParams: ["messageId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  generateAdPreviews: {
    method: 'POST',
    path: "/v1/ads/preview",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  generateKeywordHistoricalMetrics: {
    method: 'POST',
    path: "/v1/ads/keywords/historical-metrics",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  generateKeywordIdeas: {
    method: 'POST',
    path: "/v1/ads/keywords/ideas",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  getAccount: {
    method: 'GET',
    path: "/v1/accounts/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAccountCapabilities: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/capabilities",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAccountDailyPostUsage: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/daily-post-usage",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAccountGroup: {
    method: 'GET',
    path: "/v1/account-groups/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAccountHealth: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/health",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAccountMetrics: {
    method: 'GET',
    path: "/v1/metrics/accounts",
    pathParams: [],
    queryParams: ["accountId", "attribution", "cursor", "fromDate", "granularity", "groupBy", "limit", "metrics", "platform", "profileId", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAccountPosts: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/posts",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAccountSubscription: {
    method: 'GET',
    path: "/v1/billing/subscription",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAccountsHealth: {
    method: 'GET',
    path: "/v1/accounts/health",
    pathParams: [],
    queryParams: ["cursor", "limit", "platform", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAd: {
    method: 'GET',
    path: "/v1/ads/{adId}",
    pathParams: ["adId"],
    queryParams: ["fromDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdAccountBilling: {
    method: 'GET',
    path: "/v1/ads/accounts/billing",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdAccountFinance: {
    method: 'GET',
    path: "/v1/ads/accounts/finance",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdAccountHealth: {
    method: 'GET',
    path: "/v1/ads/accounts/health",
    pathParams: [],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdAccountHierarchy: {
    method: 'GET',
    path: "/v1/ads/accounts/hierarchy",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdAccountLiveEntities: {
    method: 'GET',
    path: "/v1/ads/accounts/live",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "level", "limit", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdAccountMetrics: {
    method: 'GET',
    path: "/v1/metrics/ad-accounts",
    pathParams: [],
    queryParams: ["adAccountId", "fromDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdAnalytics: {
    method: 'GET',
    path: "/v1/ads/{adId}/analytics",
    pathParams: ["adId"],
    queryParams: ["fromDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdAudience: {
    method: 'GET',
    path: "/v1/ads/audiences/{audienceId}",
    pathParams: ["audienceId"],
    queryParams: ["accountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdCampaignDetails: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "fields"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdCatalog: {
    method: 'GET',
    path: "/v1/ads/catalogs/{catalogId}",
    pathParams: ["catalogId"],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdCatalogBatch: {
    method: 'GET',
    path: "/v1/ads/catalogs/{catalogId}/batches/{handle}",
    pathParams: ["catalogId", "handle"],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdCatalogProduct: {
    method: 'GET',
    path: "/v1/ads/catalogs/{catalogId}/products/{productId}",
    pathParams: ["catalogId", "productId"],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdChange: {
    method: 'GET',
    path: "/v1/ads/changes/{changeId}",
    pathParams: ["changeId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdComments: {
    method: 'GET',
    path: "/v1/ads/{adId}/comments",
    pathParams: ["adId"],
    queryParams: ["accountId", "cursor", "limit", "placement", "since", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdConversionDestination: {
    method: 'GET',
    path: "/v1/ads/conversions/destinations/{destinationId}",
    pathParams: ["destinationId"],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdConversionMetrics: {
    method: 'GET',
    path: "/v1/ads/conversions/destinations/{destinationId}/metrics",
    pathParams: ["destinationId"],
    queryParams: ["accountId", "adAccountId", "endDate", "granularity", "startDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdCreative: {
    method: 'GET',
    path: "/v1/ads/creatives/{creativeId}",
    pathParams: ["creativeId"],
    queryParams: ["accountId", "fields", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdInsightsReport: {
    method: 'GET',
    path: "/v1/ads/insights/reports/{reportRunId}",
    pathParams: ["reportRunId"],
    queryParams: ["accountId", "after", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdMedia: {
    method: 'GET',
    path: "/v1/ads/{adId}/media",
    pathParams: ["adId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdMetrics: {
    method: 'GET',
    path: "/v1/metrics/ads",
    pathParams: [],
    queryParams: ["adId", "fromDate", "granularity", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdNegativeKeywordList: {
    method: 'GET',
    path: "/v1/ads/accounts/negative-keyword-lists/{listId}",
    pathParams: ["listId"],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdPreviews: {
    method: 'GET',
    path: "/v1/ads/{adId}/preview",
    pathParams: ["adId"],
    queryParams: ["formats"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdReview: {
    method: 'GET',
    path: "/v1/ads/{adId}/review",
    pathParams: ["adId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdRule: {
    method: 'GET',
    path: "/v1/ads/rules/{ruleId}",
    pathParams: ["ruleId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdRuleHourlyWindows: {
    method: 'GET',
    path: "/v1/ads/rules/hourly-windows",
    pathParams: [],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdSetDetails: {
    method: 'GET',
    path: "/v1/ads/ad-sets/{adSetId}",
    pathParams: ["adSetId"],
    queryParams: ["accountId", "fields", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdSetMetrics: {
    method: 'GET',
    path: "/v1/metrics/ad-sets",
    pathParams: [],
    queryParams: ["adSetId", "campaignId", "cursor", "fromDate", "granularity", "limit", "metrics", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdSetTargeting: {
    method: 'GET',
    path: "/v1/ads/ad-sets/{adSetId}/targeting",
    pathParams: ["adSetId"],
    queryParams: ["accountId", "adAccountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdTrackingTags: {
    method: 'GET',
    path: "/v1/ads/{adId}/tracking-tags",
    pathParams: ["adId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdTree: {
    method: 'GET',
    path: "/v1/ads/tree",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "fromDate", "limit", "page", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdVideoStatus: {
    method: 'GET',
    path: "/v1/ads/videos/{videoId}",
    pathParams: ["videoId"],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdsActivityLog: {
    method: 'GET',
    path: "/v1/ads/activity",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "limit", "objectId", "platform", "since", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdsAddonAccess: {
    method: 'GET',
    path: "/v1/user/ads-access",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdsSearchTerms: {
    method: 'GET',
    path: "/v1/ads/search-terms",
    pathParams: [],
    queryParams: ["accountId", "adGroupId", "campaignId", "customerId", "fromDate", "pageToken", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdsTimeline: {
    method: 'GET',
    path: "/v1/ads/timeline",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "fromDate", "platform", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdvertisingCapabilities: {
    method: 'GET',
    path: "/v1/ads/management/capabilities",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAdvertisingInsights: {
    method: 'GET',
    path: "/v1/ads/management/insights",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "endDate", "entityId", "level", "startDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAgentSkill: {
    method: 'GET',
    path: "/v1/skills/{slug}",
    pathParams: ["slug"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAiAutomationSettings: {
    method: 'GET',
    path: "/v1/ai-automation",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAllAccountsHealth: {
    method: 'GET',
    path: "/v1/accounts/health",
    pathParams: [],
    queryParams: ["cursor", "limit", "platform", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAmazonAdsConnectUrl: {
    method: 'GET',
    path: "/v1/connect/amazonads",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url", "region"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAnalytics: {
    method: 'GET',
    path: "/v1/analytics",
    pathParams: [],
    queryParams: ["postId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAnalyticsAddonAccess: {
    method: 'GET',
    path: "/v1/user/analytics-access",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAnalyticsDashboard: {
    method: 'GET',
    path: "/v1/analytics/dashboard",
    pathParams: [],
    queryParams: ["compare", "fromDate", "platform", "profileId", "recentPosts", "toDate", "topPosts"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAnalyticsDelta: {
    method: 'GET',
    path: "/v1/analytics/delta",
    pathParams: [],
    queryParams: ["cursor", "limit", "platform", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAnalyticsShareCard: {
    method: 'GET',
    path: "/v1/analytics/share-card",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "platform", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAnalyticsShareCardImage: {
    method: 'GET',
    path: "/v1/analytics/share-card/image",
    pathParams: [],
    queryParams: ["accountId", "download", "format", "fromDate", "hero", "platform", "profileId", "source", "stats", "theme", "toDate", "topPost"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getApiKey: {
    method: 'GET',
    path: "/v1/api-keys/{keyId}",
    pathParams: ["keyId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAppleAdsSearchTerms: {
    method: 'GET',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns/{campaignId}/search-terms",
    pathParams: ["accountId", "campaignId"],
    queryParams: ["endDate", "limit", "offset", "orgId", "startDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAutoRecharge: {
    method: 'GET',
    path: "/v1/balance/auto-recharge",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAutomation: {
    method: 'GET',
    path: "/v1/automations/{automationId}",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAutomationApproval: {
    method: 'GET',
    path: "/v1/automations/{automationId}/approvals/{approvalId}",
    pathParams: ["approvalId", "automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAutomationCatalog: {
    method: 'GET',
    path: "/v1/automations/catalog",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAutomationControls: {
    method: 'GET',
    path: "/v1/automations/controls",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAutomationRun: {
    method: 'GET',
    path: "/v1/automations/{automationId}/runs/{runId}",
    pathParams: ["automationId", "runId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAutomationTemplate: {
    method: 'GET',
    path: "/v1/automations/templates/{templateId}",
    pathParams: ["templateId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getAutomationTestSample: {
    method: 'GET',
    path: "/v1/automations/{automationId}/test/sample",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBalance: {
    method: 'GET',
    path: "/v1/balance",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBestTimeToPost: {
    method: 'GET',
    path: "/v1/analytics/best-time",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "platform", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBilling: {
    method: 'GET',
    path: "/v1/billing",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBillingDetails: {
    method: 'GET',
    path: "/v1/billing/details",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBillingInvoiceReceipt: {
    method: 'GET',
    path: "/v1/billing/invoices/{invoiceId}/receipt",
    pathParams: ["invoiceId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBlog: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/blogs/{blogId}",
    pathParams: ["accountId", "blogId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBlogArticle: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/blogs/{blogId}/articles/{articleId}",
    pathParams: ["accountId", "articleId", "blogId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBlueskySettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/bluesky-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBroadcast: {
    method: 'GET',
    path: "/v1/broadcasts/{broadcastId}",
    pathParams: ["broadcastId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentBudget: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/budget",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentBusinessInformation: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/business-information",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentConnector: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}",
    pathParams: ["accountId", "connectorId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentConnectorLogs: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}/logs",
    pathParams: ["accountId", "connectorId"],
    queryParams: ["endTime", "includeStats", "limit", "startTime", "summaryOnly", "toolId", "topN"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentConnectorTool: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}/tools/{toolId}",
    pathParams: ["accountId", "connectorId", "toolId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentEvent: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/events/{eventId}",
    pathParams: ["accountId", "eventId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentFaq: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/faqs/{faqId}",
    pathParams: ["accountId", "faqId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentFile: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/files/{fileId}",
    pathParams: ["accountId", "fileId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentSkill: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/skills/{skillId}",
    pathParams: ["accountId", "skillId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentStatus: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentUiSkill: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/ui-skills/{uiSkillId}",
    pathParams: ["accountId", "uiSkillId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getBusinessAgentWebsite: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/websites/{websiteId}",
    pathParams: ["accountId", "websiteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCalendarEvent: {
    method: 'GET',
    path: "/v1/calendar/events/{eventId}",
    pathParams: ["eventId"],
    queryParams: ["accountId", "calendarId", "timezone"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCall: {
    method: 'GET',
    path: "/v1/calls/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCallRecording: {
    method: 'GET',
    path: "/v1/calls/{id}/recording",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCallsUsage: {
    method: 'GET',
    path: "/v1/usage/calls",
    pathParams: [],
    queryParams: ["from", "phoneNumberId", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignAdResults: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/ad-results",
    pathParams: ["campaignId"],
    queryParams: ["from", "rankBy", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignAdSchedule: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/ad-schedule",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId", "fromDate", "includePerformance", "platform", "toDate", "windowDays"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignAnalytics: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/analytics",
    pathParams: ["campaignId"],
    queryParams: ["fromDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignBidding: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/bidding",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignConversionGoals: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/conversion-goals",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignDraft: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/drafts/{draftId}",
    pathParams: ["campaignId", "draftId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignManagerConnectUrl: {
    method: 'GET',
    path: "/v1/connect/campaignmanager360",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignManagerFloodlightReport: {
    method: 'GET',
    path: "/v1/analytics/campaignmanager360/reports/floodlight",
    pathParams: [],
    queryParams: ["accountId", "floodlightConfigurationId", "fromDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignManagerStandardReport: {
    method: 'GET',
    path: "/v1/analytics/campaignmanager360/reports/standard",
    pathParams: [],
    queryParams: ["accountId", "advertiserId", "fromDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignMetrics: {
    method: 'GET',
    path: "/v1/metrics/campaigns",
    pathParams: [],
    queryParams: ["campaignId", "fromDate", "granularity", "metrics", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignParticipant: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/participants/{participantId}",
    pathParams: ["campaignId", "participantId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignReport: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/report",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignResultEvents: {
    method: 'GET',
    path: "/v1/ads/campaign-results/events",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignResultProfit: {
    method: 'GET',
    path: "/v1/ads/campaign-results/profit",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignResultsTotals: {
    method: 'GET',
    path: "/v1/ads/campaign-results/totals",
    pathParams: [],
    queryParams: ["adAccountIds", "fromDate", "model", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignResultsUpload: {
    method: 'GET',
    path: "/v1/ads/campaign-results/uploads/{uploadId}",
    pathParams: ["uploadId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignSubmission: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/submissions/{submissionId}",
    pathParams: ["campaignId", "submissionId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCampaignTargeting: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/targeting",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getChargebeeSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/chargebee-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommentAutomation: {
    method: 'GET',
    path: "/v1/comment-automations/{automationId}",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommentLinkTracking: {
    method: 'GET',
    path: "/v1/user/comment-link-tracking",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceCatalogSync: {
    method: 'GET',
    path: "/v1/commerce/catalog-syncs/{syncId}",
    pathParams: ["syncId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceCollection: {
    method: 'GET',
    path: "/v1/commerce/collections/{collectionId}",
    pathParams: ["collectionId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceCustomer: {
    method: 'GET',
    path: "/v1/commerce/customers/{customerId}",
    pathParams: ["customerId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceDiscount: {
    method: 'GET',
    path: "/v1/commerce/discounts/{discountId}",
    pathParams: ["discountId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceDraftOrder: {
    method: 'GET',
    path: "/v1/commerce/draft-orders/{draftOrderId}",
    pathParams: ["draftOrderId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceMenu: {
    method: 'GET',
    path: "/v1/commerce/menus/{menuId}",
    pathParams: ["menuId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceMetaobject: {
    method: 'GET',
    path: "/v1/commerce/metaobjects/{metaobjectId}",
    pathParams: ["metaobjectId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceOrder: {
    method: 'GET',
    path: "/v1/commerce/orders/{orderId}",
    pathParams: ["orderId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommercePage: {
    method: 'GET',
    path: "/v1/commerce/pages/{pageId}",
    pathParams: ["pageId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceProduct: {
    method: 'GET',
    path: "/v1/commerce/products/{productId}",
    pathParams: ["productId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCommerceStore: {
    method: 'GET',
    path: "/v1/commerce/store",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConnectCustomDomain: {
    method: 'GET',
    path: "/v1/connect/custom-domains/{domainId}",
    pathParams: ["domainId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConnectHandoff: {
    method: 'GET',
    path: "/v1/connect/handoffs/{handoffId}",
    pathParams: ["handoffId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConnectUrl: {
    method: 'GET',
    path: "/v1/connect/{platform}",
    pathParams: ["platform"],
    queryParams: ["allowNoLocation", "headless", "loginHint", "loginMethod", "oauthAppId", "profileId", "reconnectAccountId", "redirect_url", "scopes"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConnectWelcomeScreen: {
    method: 'GET',
    path: "/v1/connect/welcome-screen",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConnectionInvite: {
    method: 'GET',
    path: "/v1/connections/invites/{inviteId}",
    pathParams: ["inviteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getContact: {
    method: 'GET',
    path: "/v1/contacts/{contactId}",
    pathParams: ["contactId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getContactChannels: {
    method: 'GET',
    path: "/v1/contacts/{contactId}/channels",
    pathParams: ["contactId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getContentDecay: {
    method: 'GET',
    path: "/v1/analytics/content-decay",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "platform", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getContentFormatBreakdown: {
    method: 'GET',
    path: "/v1/analytics/format-breakdown",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "platform", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getContentRetention: {
    method: 'GET',
    path: "/v1/content-retention",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConversationAutomationHold: {
    method: 'GET',
    path: "/v1/inbox/conversations/{conversationId}/automation-hold",
    pathParams: ["conversationId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConversionDestination: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/conversion-destinations/{destinationId}",
    pathParams: ["accountId", "destinationId"],
    queryParams: ["adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConversionMetrics: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/conversion-destinations/{destinationId}/metrics",
    pathParams: ["accountId", "destinationId"],
    queryParams: ["adAccountId", "endDate", "granularity", "startDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConversionPaths: {
    method: 'GET',
    path: "/v1/events/paths",
    pathParams: [],
    queryParams: ["fromDate", "limit", "profileId", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getConversionsQuality: {
    method: 'GET',
    path: "/v1/ads/conversions/quality",
    pathParams: [],
    queryParams: ["accountId", "destinationId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCreatorCampaign: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCreatorPayouts: {
    method: 'GET',
    path: "/v1/public/creator-campaigns/{token}/payouts",
    pathParams: ["token"],
    queryParams: ["limit", "skip"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCreatorPortal: {
    method: 'GET',
    path: "/v1/public/creator-campaigns/{token}",
    pathParams: ["token"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCrmContact: {
    method: 'GET',
    path: "/v1/crm/{accountId}/contacts/{contactId}",
    pathParams: ["accountId", "contactId"],
    queryParams: ["includeRaw", "properties"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCrmDeal: {
    method: 'GET',
    path: "/v1/crm/{accountId}/deals/{dealId}",
    pathParams: ["accountId", "dealId"],
    queryParams: ["includeRaw", "properties"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCrmSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/crm-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCrmSyncStatus: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/crm-sync-status",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCurrentSession: {
    method: 'GET',
    path: "/v1/auth/me",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCurrentUser: {
    method: 'GET',
    path: "/v1/users/me",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getCustomField: {
    method: 'GET',
    path: "/v1/custom-fields/{fieldId}",
    pathParams: ["fieldId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getDailyMetrics: {
    method: 'GET',
    path: "/v1/analytics/daily-metrics",
    pathParams: [],
    queryParams: ["accountId", "attribution", "fromDate", "platform", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getDiscordChannels: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/discord-channels",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getDiscordGuildMember: {
    method: 'GET',
    path: "/v1/discord/guilds/{guildId}/members/{userId}",
    pathParams: ["guildId", "userId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getDiscordScheduledEvent: {
    method: 'GET',
    path: "/v1/discord/guilds/{guildId}/events/{eventId}",
    pathParams: ["eventId", "guildId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getDiscordSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/discord-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getDsaDefaults: {
    method: 'GET',
    path: "/v1/ads/dsa-defaults",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getDsaRecommendations: {
    method: 'GET',
    path: "/v1/ads/dsa-recommendations",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getEmailConnectUrl: {
    method: 'GET',
    path: "/v1/connect/email",
    pathParams: [],
    queryParams: ["email", "name", "profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getEmailDraft: {
    method: 'GET',
    path: "/v1/email/drafts/{draftId}",
    pathParams: ["draftId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getEmailMessage: {
    method: 'GET',
    path: "/v1/email/messages/{messageId}",
    pathParams: ["messageId"],
    queryParams: ["accountId", "clean", "includeHeaders", "raw"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getEmailSignature: {
    method: 'GET',
    path: "/v1/email/signatures/{signatureId}",
    pathParams: ["signatureId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getEmailThread: {
    method: 'GET',
    path: "/v1/email/threads/{threadId}",
    pathParams: ["threadId"],
    queryParams: ["accountId", "clean"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getEvent: {
    method: 'GET',
    path: "/v1/events/{eventId}",
    pathParams: ["eventId"],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getEventsAccuracy: {
    method: 'GET',
    path: "/v1/events/accuracy",
    pathParams: [],
    queryParams: ["period", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getEventsOverview: {
    method: 'GET',
    path: "/v1/events/overview",
    pathParams: [],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getEventsOverviewDaily: {
    method: 'GET',
    path: "/v1/events/overview/daily",
    pathParams: [],
    queryParams: ["eventName", "period", "platform", "profileId", "sources"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFacebookDemographics: {
    method: 'GET',
    path: "/v1/analytics/facebook/demographics",
    pathParams: [],
    queryParams: ["accountId", "breakdown"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFacebookPageImages: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/facebook-page-images",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFacebookPageInfo: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/facebook-page-info",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFacebookPageInsights: {
    method: 'GET',
    path: "/v1/analytics/facebook/page-insights",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "metricType", "metrics", "since", "toDate", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFacebookPages: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/facebook-page",
    pathParams: ["accountId"],
    queryParams: ["refresh"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFacebookPostEarnings: {
    method: 'GET',
    path: "/v1/analytics/facebook/post-earnings",
    pathParams: [],
    queryParams: ["accountId", "metrics", "postId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFacebookPostReactions: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/facebook-post-reactions",
    pathParams: ["accountId"],
    queryParams: ["postId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFile: {
    method: 'GET',
    path: "/v1/files/{fileId}",
    pathParams: ["fileId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFileShareLink: {
    method: 'GET',
    path: "/v1/files/{fileId}/share-link",
    pathParams: ["fileId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getFollowerStats: {
    method: 'GET',
    path: "/v1/accounts/follower-stats",
    pathParams: [],
    queryParams: ["accountIds", "fromDate", "granularity", "profileId", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getForwardingRule: {
    method: 'GET',
    path: "/v1/events/forwarding-rules/{ruleId}",
    pathParams: ["ruleId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGmbAttributeMetadata: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-attribute-metadata",
    pathParams: ["accountId"],
    queryParams: ["categoryName", "languageCode", "locationId", "pageSize", "pageToken", "regionCode"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGmbLocations: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-locations",
    pathParams: ["accountId"],
    queryParams: ["limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGohighlevelConnectUrl: {
    method: 'GET',
    path: "/v1/connect/gohighlevel",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGohighlevelFunnelTracking: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gohighlevel-funnel-tracking",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGohighlevelSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gohighlevel-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleAnalyticsConnectUrl: {
    method: 'GET',
    path: "/v1/connect/googleanalytics",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url", "welcome"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleAnalyticsMetadata: {
    method: 'GET',
    path: "/v1/analytics/googleanalytics/metadata",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleAssetGroup: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/asset-groups/{assetGroupId}",
    pathParams: ["assetGroupId", "campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessAccountPerformanceLegacy: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/google-business-performance",
    pathParams: ["accountId"],
    queryParams: ["endDate", "metrics", "startDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessAttributes: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-attributes",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessFoodMenus: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-food-menus",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessLocationDetails: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-location-details",
    pathParams: ["accountId"],
    queryParams: ["locationId", "readMask"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessPerformance: {
    method: 'GET',
    path: "/v1/analytics/googlebusiness/performance",
    pathParams: [],
    queryParams: ["accountId", "endDate", "fromDate", "metrics", "startDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessPost: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/google-business-posts/{postId}",
    pathParams: ["accountId", "postId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessReview: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-reviews/{reviewId}",
    pathParams: ["accountId", "reviewId"],
    queryParams: ["locationId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessReviewNative: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/google-business-reviews/{reviewId}",
    pathParams: ["accountId", "reviewId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessReviews: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-reviews",
    pathParams: ["accountId"],
    queryParams: ["locationId", "pageSize", "pageToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessSearchKeywords: {
    method: 'GET',
    path: "/v1/analytics/googlebusiness/search-keywords",
    pathParams: [],
    queryParams: ["accountId", "endMonth", "startMonth"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessServices: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-services",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleBusinessVerifications: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-verifications",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getGoogleSearchConsoleConnectUrl: {
    method: 'GET',
    path: "/v1/connect/googlesearchconsole",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url", "welcome"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getHealth: {
    method: 'GET',
    path: "/v1/health",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getHubSpotConnectUrl: {
    method: 'GET',
    path: "/v1/connect/hubspot",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getHubSpotSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/hubspot-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getImessageGroup: {
    method: 'GET',
    path: "/v1/imessage/groups/{conversationId}",
    pathParams: ["conversationId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getImessageSender: {
    method: 'GET',
    path: "/v1/imessage/senders/{senderId}",
    pathParams: ["senderId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxAddonAccess: {
    method: 'GET',
    path: "/v1/user/inbox-access",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxConversation: {
    method: 'GET',
    path: "/v1/inbox/conversations/{conversationId}",
    pathParams: ["conversationId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxConversationAnalytics: {
    method: 'GET',
    path: "/v1/analytics/inbox/conversations/{conversationId}",
    pathParams: ["conversationId"],
    queryParams: ["fromDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxConversationMessages: {
    method: 'GET',
    path: "/v1/inbox/conversations/{conversationId}/messages",
    pathParams: ["conversationId"],
    queryParams: ["accountId", "cursor", "limit", "sortOrder"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxHeatmap: {
    method: 'GET',
    path: "/v1/analytics/inbox/heatmap",
    pathParams: [],
    queryParams: ["accountId", "action", "fromDate", "platform", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxMetrics: {
    method: 'GET',
    path: "/v1/metrics/inbox",
    pathParams: [],
    queryParams: ["accountId", "conversationId", "cursor", "fromDate", "granularity", "groupBy", "include", "limit", "metrics", "platform", "profileId", "sort", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxPostComments: {
    method: 'GET',
    path: "/v1/inbox/comments/{postId}",
    pathParams: ["postId"],
    queryParams: ["accountId", "cursor", "limit", "moderationStatus"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxResponseTime: {
    method: 'GET',
    path: "/v1/analytics/inbox/response-time",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "platform", "profileId", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxSettings: {
    method: 'GET',
    path: "/v1/inbox/settings",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxSourceBreakdown: {
    method: 'GET',
    path: "/v1/analytics/inbox/source-breakdown",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "platform", "profileId", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxTopAccounts: {
    method: 'GET',
    path: "/v1/analytics/inbox/top-accounts",
    pathParams: [],
    queryParams: ["fromDate", "limit", "platform", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxUnreadCount: {
    method: 'GET',
    path: "/v1/inbox/unread-count",
    pathParams: [],
    queryParams: ["accountId", "platform", "profileId", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInboxVolume: {
    method: 'GET',
    path: "/v1/analytics/inbox/volume",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "platform", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInsightMetrics: {
    method: 'GET',
    path: "/v1/metrics/insights",
    pathParams: [],
    queryParams: ["accountId", "breakdown", "cursor", "fromDate", "granularity", "groupBy", "include", "limit", "metrics", "platformPostId", "timeframe", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramAccountInsights: {
    method: 'GET',
    path: "/v1/analytics/instagram/account-insights",
    pathParams: [],
    queryParams: ["accountId", "breakdown", "fromDate", "metricType", "metrics", "since", "toDate", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramAudio: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/audio/{audioId}",
    pathParams: ["accountId", "audioId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramBusinessDiscovery: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/business-discovery",
    pathParams: ["accountId"],
    queryParams: ["limit", "username"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramDemographics: {
    method: 'GET',
    path: "/v1/analytics/instagram/demographics",
    pathParams: [],
    queryParams: ["accountId", "breakdown", "metric", "timeframe"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramFollowStatus: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/follow-status/{userId}",
    pathParams: ["accountId", "userId"],
    queryParams: ["refresh"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramFollowerHistory: {
    method: 'GET',
    path: "/v1/analytics/instagram/follower-history",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "metricType", "metrics", "since", "toDate", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramIceBreakers: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram-ice-breakers",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramMentionedComment: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/mentions/comments/{commentId}",
    pathParams: ["accountId", "commentId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramMentionedMedia: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/mentions/media/{mediaId}",
    pathParams: ["accountId", "mediaId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramOnlineFollowers: {
    method: 'GET',
    path: "/v1/analytics/instagram/online-followers",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramPublishingLimit: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/publishing-limit",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getInstagramStoryInsights: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/stories/{storyId}/insights",
    pathParams: ["accountId", "storyId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getIosFourteenCampaignLimits: {
    method: 'GET',
    path: "/v1/ads/ios-fourteen-campaign-limits",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "applicationId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getJob: {
    method: 'GET',
    path: "/v1/jobs/{jobId}",
    pathParams: ["jobId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getJobResult: {
    method: 'GET',
    path: "/v1/jobs/{jobId}/result",
    pathParams: ["jobId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLatestConversionAudit: {
    method: 'GET',
    path: "/v1/conversion-audit/latest",
    pathParams: [],
    queryParams: ["host"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLeadForm: {
    method: 'GET',
    path: "/v1/ads/lead-forms/{formId}",
    pathParams: ["formId"],
    queryParams: ["accountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLinkedInAggregateAnalytics: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/linkedin-aggregate-analytics",
    pathParams: ["accountId"],
    queryParams: ["aggregation", "endDate", "fromDate", "metrics", "startDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLinkedInBidPricing: {
    method: 'POST',
    path: "/v1/ads/targeting/bid-pricing",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  getLinkedInDemographics: {
    method: 'GET',
    path: "/v1/analytics/linkedin/demographics",
    pathParams: [],
    queryParams: ["accountId", "breakdown"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLinkedInMentions: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/linkedin-mentions",
    pathParams: ["accountId"],
    queryParams: ["displayName", "url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLinkedInOrgAggregateAnalytics: {
    method: 'GET',
    path: "/v1/analytics/linkedin/org-aggregate-analytics",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "metricType", "metrics", "since", "toDate", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLinkedInOrganizations: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/linkedin-organizations",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLinkedInPostAnalytics: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/linkedin-post-analytics",
    pathParams: ["accountId"],
    queryParams: ["urn"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLinkedInPostReactions: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/linkedin-post-reactions",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit", "urn"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLinkedInSupplyForecast: {
    method: 'POST',
    path: "/v1/ads/targeting/supply-forecast",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  getLogFacets: {
    method: 'GET',
    path: "/v1/logs/facets",
    pathParams: [],
    queryParams: ["days", "from"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLogHistogram: {
    method: 'GET',
    path: "/v1/logs/histogram",
    pathParams: [],
    queryParams: ["accountId", "account_id", "apiKeyId", "api_key_id", "bucketSeconds", "bucket_seconds", "days", "errorCode", "from", "method", "platform", "profileId", "requestId", "request_id", "route", "source", "status", "statusCode", "status_code", "to", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getLtvCohorts: {
    method: 'GET',
    path: "/v1/events/ltv",
    pathParams: [],
    queryParams: ["fromMonth", "profileId", "toMonth"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMediaPresignedUrl: {
    method: 'POST',
    path: "/v1/media/presign",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  getMediaUploadLink: {
    method: 'GET',
    path: "/v1/media/upload-links/{uploadLinkId}",
    pathParams: ["uploadLinkId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMessageAttachment: {
    method: 'GET',
    path: "/v1/inbox/conversations/{conversationId}/messages/{messageId}/attachments/{index}",
    pathParams: ["conversationId", "index", "messageId"],
    queryParams: ["accountId", "format"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMessengerContact: {
    method: 'GET',
    path: "/v1/inbox/conversations/{conversationId}/messenger-contact",
    pathParams: ["conversationId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMessengerGetStarted: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/messenger-get-started",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMessengerGreeting: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/messenger-greeting",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMessengerIceBreakers: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/messenger-ice-breakers",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMessengerMenu: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/messenger-menu",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMetaConversionAudit: {
    method: 'GET',
    path: "/v1/conversion-audit/meta-audit",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "pixelId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMetaCreativeTest: {
    method: 'GET',
    path: "/v1/ads/creative-tests/{testId}",
    pathParams: ["testId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMetaSavedAudience: {
    method: 'GET',
    path: "/v1/ads/saved-audiences/{savedAudienceId}",
    pathParams: ["savedAudienceId"],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getMetricsCatalog: {
    method: 'GET',
    path: "/v1/metrics/catalog",
    pathParams: [],
    queryParams: ["entity", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getNextQueueSlot: {
    method: 'GET',
    path: "/v1/queue/next-slot",
    pathParams: [],
    queryParams: ["profileId", "queueId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getNotificationSettings: {
    method: 'GET',
    path: "/v1/notifications/settings",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getOAuthApp: {
    method: 'GET',
    path: "/v1/connect/oauth-apps/{appId}",
    pathParams: ["appId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getOAuthUserInfo: {
    method: 'GET',
    path: "/oauth/userinfo",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getOrgConnection: {
    method: 'GET',
    path: "/v1/org-connections/{orgConnectionId}",
    pathParams: ["orgConnectionId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPaddleSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/paddle-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPageWebhookSubscription: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/webhook-subscription",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPendingOAuthData: {
    method: 'GET',
    path: "/v1/connect/pending-data",
    pathParams: [],
    queryParams: ["token"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPhoneNumber: {
    method: 'GET',
    path: "/v1/phone-numbers/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPhoneNumberRemediation: {
    method: 'GET',
    path: "/v1/phone-numbers/{id}/remediate",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPinterestAccountInsights: {
    method: 'GET',
    path: "/v1/analytics/pinterest/account-insights",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "metricType", "metrics", "since", "toDate", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPinterestBoards: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/pinterest-boards",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPost: {
    method: 'GET',
    path: "/v1/posts/{postId}",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPostAuthenticity: {
    method: 'GET',
    path: "/v1/posts/{postId}/authenticity",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPostMetrics: {
    method: 'GET',
    path: "/v1/metrics/posts",
    pathParams: [],
    queryParams: ["accountId", "changedSince", "cursor", "fromDate", "granularity", "limit", "metrics", "platform", "platformPostId", "postId", "profileId", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPostPoll: {
    method: 'GET',
    path: "/v1/posts/{postId}/poll",
    pathParams: ["postId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPostSamples: {
    method: 'GET',
    path: "/v1/analytics/samples",
    pathParams: [],
    queryParams: ["fromDate", "limit", "postId", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPostTimeline: {
    method: 'GET',
    path: "/v1/analytics/post-timeline",
    pathParams: [],
    queryParams: ["fromDate", "postId", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getPostingFrequency: {
    method: 'GET',
    path: "/v1/analytics/posting-frequency",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "platform", "profileId", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getProduct: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/products/{productId}",
    pathParams: ["accountId", "productId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getProfile: {
    method: 'GET',
    path: "/v1/profiles/{profileId}",
    pathParams: ["profileId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getProfileLimits: {
    method: 'GET',
    path: "/v1/profiles/{profileId}/limits",
    pathParams: ["profileId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getQueue: {
    method: 'GET',
    path: "/v1/queues/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getRedditFeed: {
    method: 'GET',
    path: "/v1/reddit/feed",
    pathParams: [],
    queryParams: ["accountId", "after", "limit", "sort", "subreddit", "t"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getRedditFlairs: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/reddit-flairs",
    pathParams: ["accountId"],
    queryParams: ["subreddit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getRedditPostComments: {
    method: 'GET',
    path: "/v1/reddit/comments/{postId}",
    pathParams: ["postId"],
    queryParams: ["accountId", "commentId", "limit", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getRedditSubreddits: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/reddit-subreddits",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getRfPrediction: {
    method: 'GET',
    path: "/v1/ads/rf-predictions/{predictionId}",
    pathParams: ["predictionId"],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSalesforceConnectUrl: {
    method: 'GET',
    path: "/v1/connect/salesforce",
    pathParams: [],
    queryParams: ["environment", "profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSalesforceSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/salesforce-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getScheduledEmail: {
    method: 'GET',
    path: "/v1/email/messages/scheduled/{scheduleId}",
    pathParams: ["scheduleId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getScimServiceProviderConfig: {
    method: 'GET',
    path: "/v1/scim/v2/ServiceProviderConfig",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getScimUser: {
    method: 'GET',
    path: "/v1/scim/v2/Users/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSequence: {
    method: 'GET',
    path: "/v1/sequences/{sequenceId}",
    pathParams: ["sequenceId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSharedAutomationTemplate: {
    method: 'GET',
    path: "/v1/automations/templates/shared/{shareToken}",
    pathParams: ["shareToken"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getShopifyBilling: {
    method: 'GET',
    path: "/v1/billing/shopify",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getShopifyConnectUrl: {
    method: 'GET',
    path: "/v1/connect/shopify",
    pathParams: [],
    queryParams: ["commerce", "profileId", "redirect_url", "shop"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSlackSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/slack-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSmsBrand: {
    method: 'GET',
    path: "/v1/sms/brands/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSmsCampaign: {
    method: 'GET',
    path: "/v1/sms/campaigns/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSmsMessage: {
    method: 'GET',
    path: "/v1/sms/messages/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSmsSenderId: {
    method: 'GET',
    path: "/v1/sms/sender-ids/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSmsUsage: {
    method: 'GET',
    path: "/v1/usage/sms",
    pathParams: [],
    queryParams: ["from", "phoneNumberId", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSnapchatPublicProfileInsights: {
    method: 'GET',
    path: "/v1/analytics/snapchat/profile-insights",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "metricType", "metrics", "since", "toDate", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSsoConnection: {
    method: 'GET',
    path: "/v1/sso",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getStatus: {
    method: 'GET',
    path: "/v1/status",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getStoreSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/store-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getStripeConnectUrl: {
    method: 'GET',
    path: "/v1/connect/stripe",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getStripeSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/stripe-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSubredditRules: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/reddit-subreddits/{subreddit}/rules",
    pathParams: ["accountId", "subreddit"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSupportAnswer: {
    method: 'GET',
    path: "/v1/support/runs/{runId}",
    pathParams: ["runId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSurveyAnswers: {
    method: 'GET',
    path: "/v1/events/survey-answers",
    pathParams: [],
    queryParams: ["cursor", "from", "fromDate", "limit", "profileId", "source", "to", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getSurveyAnswersByPath: {
    method: 'GET',
    path: "/v1/events/survey",
    pathParams: [],
    queryParams: ["cursor", "from", "fromDate", "limit", "profileId", "source", "to", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTagNewAds: {
    method: 'GET',
    path: "/v1/ads/campaign-results/tag-new-ads",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTelegramCommands: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/telegram-commands",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTikTokAccountInsights: {
    method: 'GET',
    path: "/v1/analytics/tiktok/account-insights",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "metricType", "metrics", "since", "toDate", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTikTokBusinessConnectUrl: {
    method: 'GET',
    path: "/v1/connect/tiktok/business",
    pathParams: [],
    queryParams: ["accountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTikTokCreatorInfo: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tiktok/creator-info",
    pathParams: ["accountId"],
    queryParams: ["mediaType"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTikTokDemographics: {
    method: 'GET',
    path: "/v1/analytics/tiktok/demographics",
    pathParams: [],
    queryParams: ["accountId", "breakdown"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTikTokShopConnectUrl: {
    method: 'GET',
    path: "/v1/connect/tiktokshop",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTikTokSmartPlusAdReview: {
    method: 'GET',
    path: "/v1/ads/{adId}/tiktok-smart-plus-review",
    pathParams: ["adId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTikTokSmartPlusMaterialReport: {
    method: 'GET',
    path: "/v1/ads/tiktok-smart-plus-materials",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "adGroupIds", "endDate", "level", "page", "pageSize", "smartPlusAdIds", "startDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTikTokUserProfile: {
    method: 'GET',
    path: "/v1/analytics/tiktok/profile",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTrackingLink: {
    method: 'GET',
    path: "/v1/tracking-links/{linkId}",
    pathParams: ["linkId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTrackingLinkStats: {
    method: 'GET',
    path: "/v1/tracking-links/{linkId}/stats",
    pathParams: ["linkId"],
    queryParams: ["fromDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTrackingSite: {
    method: 'GET',
    path: "/v1/tracking-sites/{siteId}",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTrackingSiteDnsSetup: {
    method: 'GET',
    path: "/v1/tracking-sites/{siteId}/dns-setup",
    pathParams: ["siteId"],
    queryParams: ["hostname"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTrackingTag: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}",
    pathParams: ["accountId", "tagId"],
    queryParams: ["adAccountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTrackingTagDiagnostics: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/diagnostics",
    pathParams: ["accountId", "tagId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTrackingTagStats: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/stats",
    pathParams: ["accountId", "tagId"],
    queryParams: ["aggregation", "endTime", "platform", "startTime"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTrackingTagStoreInstall: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/install",
    pathParams: ["accountId", "tagId"],
    queryParams: ["adAccountId", "storeAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTrackingWindow: {
    method: 'GET',
    path: "/v1/analytics/tracking/{windowId}",
    pathParams: ["windowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTweet: {
    method: 'GET',
    path: "/v1/twitter/tweet",
    pathParams: [],
    queryParams: ["accountId", "id", "tweetId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getTwoFactorStatus: {
    method: 'GET',
    path: "/v1/auth/two-factor",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getUsage: {
    method: 'GET',
    path: "/v1/usage",
    pathParams: [],
    queryParams: ["from", "granularity", "range", "reconcile", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getUsageSpend: {
    method: 'GET',
    path: "/v1/usage/spend",
    pathParams: [],
    queryParams: ["accountId", "from", "granularity", "profileId", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getUsageStats: {
    method: 'GET',
    path: "/v1/usage-stats",
    pathParams: [],
    queryParams: ["reconcile"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getUser: {
    method: 'GET',
    path: "/v1/users/{userId}",
    pathParams: ["userId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getValueRuleSet: {
    method: 'GET',
    path: "/v1/ads/value-rule-sets/{valueRuleSetId}",
    pathParams: ["valueRuleSetId"],
    queryParams: ["accountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getVerification: {
    method: 'GET',
    path: "/v1/verify/verifications/{verificationId}",
    pathParams: ["verificationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getVoiceCall: {
    method: 'GET',
    path: "/v1/voice/calls/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getVoiceCallEstimate: {
    method: 'GET',
    path: "/v1/voice/calls/estimate",
    pathParams: [],
    queryParams: ["to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getVoiceCallRecording: {
    method: 'GET',
    path: "/v1/voice/calls/{id}/recording",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWebflowConnectUrl: {
    method: 'GET',
    path: "/v1/connect/webflow",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWebhookCredentials: {
    method: 'GET',
    path: "/v1/webhooks/{webhookId}/credentials",
    pathParams: ["webhookId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  getWebhookDeliveryStats: {
    method: 'GET',
    path: "/v1/webhooks/logs/stats",
    pathParams: [],
    queryParams: ["days"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  getWebhookEndpoint: {
    method: 'GET',
    path: "/v1/webhooks/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  getWebhookLogFacets: {
    method: 'GET',
    path: "/v1/webhooks/logs/facets",
    pathParams: [],
    queryParams: ["days", "webhookId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  getWebhookLogHistogram: {
    method: 'GET',
    path: "/v1/webhooks/logs/histogram",
    pathParams: [],
    queryParams: ["bucketSeconds", "days", "status", "webhookId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  getWebhookLogs: {
    method: 'GET',
    path: "/v1/webhooks/logs",
    pathParams: [],
    queryParams: ["eventId", "limit", "skip", "status", "webhookId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  getWebhookSettings: {
    method: 'GET',
    path: "/v1/webhooks/settings",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  getWechatConnectUrl: {
    method: 'GET',
    path: "/v1/connect/wechat",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWechatIpWhitelist: {
    method: 'GET',
    path: "/v1/connect/wechat/ip-whitelist",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWechatServerConfig: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/wechat-server-config",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppBlockStatus: {
    method: 'GET',
    path: "/v1/whatsapp/block-users/status",
    pathParams: [],
    queryParams: ["accountId", "user"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppBlockedUsers: {
    method: 'GET',
    path: "/v1/whatsapp/block-users",
    pathParams: [],
    queryParams: ["accountId", "after", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppBusinessProfile: {
    method: 'GET',
    path: "/v1/whatsapp/business-profile",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppCall: {
    method: 'GET',
    path: "/v1/whatsapp/calls/{id}",
    pathParams: ["id"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppCallEstimate: {
    method: 'GET',
    path: "/v1/whatsapp/calls/estimate",
    pathParams: [],
    queryParams: ["accountId", "minutes", "recording", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppCallPermissions: {
    method: 'GET',
    path: "/v1/whatsapp/call-permissions",
    pathParams: [],
    queryParams: ["accountId", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppCallRecording: {
    method: 'GET',
    path: "/v1/whatsapp/calls/{id}/recording",
    pathParams: ["id"],
    queryParams: ["accountId", "as"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppCalling: {
    method: 'GET',
    path: "/v1/phone-numbers/{id}/whatsapp/calling",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppCallingConfig: {
    method: 'GET',
    path: "/v1/whatsapp/calling",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppCommerceSettings: {
    method: 'GET',
    path: "/v1/whatsapp/commerce-settings",
    pathParams: [],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppConversationalAutomation: {
    method: 'GET',
    path: "/v1/whatsapp/conversational-automation",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppDataset: {
    method: 'GET',
    path: "/v1/whatsapp/dataset",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppDisplayName: {
    method: 'GET',
    path: "/v1/whatsapp/business-profile/display-name",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppFlow: {
    method: 'GET',
    path: "/v1/whatsapp/flows/{flowId}",
    pathParams: ["flowId"],
    queryParams: ["accountId", "fields"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppFlowJson: {
    method: 'GET',
    path: "/v1/whatsapp/flows/{flowId}/json",
    pathParams: ["flowId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppFlowPreview: {
    method: 'GET',
    path: "/v1/whatsapp/flows/{flowId}/preview",
    pathParams: ["flowId"],
    queryParams: ["accountId", "invalidate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppFlowsEncryptionKey: {
    method: 'GET',
    path: "/v1/whatsapp/flows/encryption-key",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppGroupChat: {
    method: 'GET',
    path: "/v1/whatsapp/wa-groups/{groupId}",
    pathParams: ["groupId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppLibraryTemplate: {
    method: 'GET',
    path: "/v1/whatsapp/template-library",
    pathParams: [],
    queryParams: ["accountId", "language", "name"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppMedia: {
    method: 'GET',
    path: "/v1/whatsapp/media/{mediaId}",
    pathParams: ["mediaId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppNumberInfo: {
    method: 'GET',
    path: "/v1/whatsapp/number-info",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppNumberKycForm: {
    method: 'GET',
    path: "/v1/whatsapp/phone-numbers/kyc",
    pathParams: [],
    queryParams: ["country", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppNumberRemediation: {
    method: 'GET',
    path: "/v1/whatsapp/phone-numbers/{id}/remediate",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppPhoneNumber: {
    method: 'GET',
    path: "/v1/whatsapp/phone-numbers/{phoneNumberId}",
    pathParams: ["phoneNumberId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppPhoneNumbers: {
    method: 'GET',
    path: "/v1/whatsapp/phone-numbers",
    pathParams: [],
    queryParams: ["profileId", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppPricingAnalytics: {
    method: 'GET',
    path: "/v1/whatsapp/pricing-analytics",
    pathParams: [],
    queryParams: ["accountId", "countryCodes", "dimensions", "end", "granularity", "metricTypes", "pricingCategories", "pricingTypes", "start"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppSdkConfig: {
    method: 'GET',
    path: "/v1/connect/whatsapp/sdk-config",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppTemplate: {
    method: 'GET',
    path: "/v1/whatsapp/templates/{templateName}",
    pathParams: ["templateName"],
    queryParams: ["accountId", "language", "templateId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppTemplateById: {
    method: 'GET',
    path: "/v1/whatsapp/templates/id/{templateId}",
    pathParams: ["templateId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsAppTemplates: {
    method: 'GET',
    path: "/v1/whatsapp/templates",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsappBusinessUsername: {
    method: 'GET',
    path: "/v1/whatsapp/business-profile/username",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhatsappBusinessUsernameSuggestions: {
    method: 'GET',
    path: "/v1/whatsapp/business-profile/username/suggestions",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWhopSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/whop-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWixConnectUrl: {
    method: 'GET',
    path: "/v1/connect/wix",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWordPressAuthUrl: {
    method: 'GET',
    path: "/v1/connect/wordpress",
    pathParams: [],
    queryParams: ["profileId", "reconnectAccountId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWorkflow: {
    method: 'GET',
    path: "/v1/workflows/{workflowId}",
    pathParams: ["workflowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWorkflowVersion: {
    method: 'GET',
    path: "/v1/workflows/{workflowId}/versions/{version}",
    pathParams: ["version", "workflowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getWorkspace: {
    method: 'GET',
    path: "/v1/workspaces/{workspaceId}",
    pathParams: ["workspaceId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getXApiPricing: {
    method: 'GET',
    path: "/v1/billing/x-pricing",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getYouTubeChannelInsights: {
    method: 'GET',
    path: "/v1/analytics/youtube/channel-insights",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "metricType", "metrics", "since", "toDate", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getYouTubeDailyViews: {
    method: 'GET',
    path: "/v1/analytics/youtube/daily-views",
    pathParams: [],
    queryParams: ["accountId", "endDate", "fromDate", "startDate", "toDate", "videoId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getYouTubeDemographics: {
    method: 'GET',
    path: "/v1/analytics/youtube/demographics",
    pathParams: [],
    queryParams: ["accountId", "breakdown", "endDate", "fromDate", "startDate", "toDate", "videoId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getYouTubeVideoRetention: {
    method: 'GET',
    path: "/v1/analytics/youtube/video-retention",
    pathParams: [],
    queryParams: ["accountId", "endDate", "fromDate", "startDate", "toDate", "videoId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getYoutubeCaptions: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/youtube-captions",
    pathParams: ["accountId"],
    queryParams: ["format", "language", "refresh", "videoId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getYoutubePlaylists: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/youtube-playlists",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  getZernioAutomationTemplate: {
    method: 'GET',
    path: "/v1/automations/templates/zernio/{templateId}",
    pathParams: ["templateId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  grantBusinessPartner: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-partners",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  handleOAuthCallback: {
    method: 'POST',
    path: "/v1/connect/{platform}",
    pathParams: ["platform"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  hideAdComment: {
    method: 'POST',
    path: "/v1/ads/{adId}/comments/{commentId}/hide",
    pathParams: ["adId", "commentId"],
    queryParams: ["accountId", "since", "until"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  hideInboxComment: {
    method: 'POST',
    path: "/v1/inbox/comments/{postId}/{commentId}/hide",
    pathParams: ["commentId", "postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  hidePost: {
    method: 'POST',
    path: "/v1/posts/{postId}/hide",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  hideThreadsReply: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/threads-replies/{replyId}/hidden",
    pathParams: ["accountId", "replyId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  importEmailSignatures: {
    method: 'POST',
    path: "/v1/email/signatures/import",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  initiateCliDeviceAuth: {
    method: 'POST',
    path: "/v1/auth/cli/initiate",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  initiateTelegramConnect: {
    method: 'POST',
    path: "/v1/connect/telegram",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  initiateWhatsAppCall: {
    method: 'POST',
    path: "/v1/whatsapp/calls",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  inspectGoogleSearchConsoleUrl: {
    method: 'POST',
    path: "/v1/analytics/googlesearchconsole/url-inspection",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  installAutomationTemplate: {
    method: 'POST',
    path: "/v1/automations/templates/{templateId}/install",
    pathParams: ["templateId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  installSharedAutomationTemplate: {
    method: 'POST',
    path: "/v1/automations/templates/shared/{shareToken}/install",
    pathParams: ["shareToken"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  installTrackingSiteWithTagManager: {
    method: 'POST',
    path: "/v1/tracking-sites/{siteId}/tag-manager",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  installTrackingTagOnStore: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/install",
    pathParams: ["accountId", "tagId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  installZernioAutomationTemplate: {
    method: 'POST',
    path: "/v1/automations/templates/zernio/{templateId}/install",
    pathParams: ["templateId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  inviteAdAccountToManager: {
    method: 'POST',
    path: "/v1/ads/accounts/manager-links",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  inviteAdAccountUser: {
    method: 'POST',
    path: "/v1/ads/accounts/user-invitations",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  joinCreatorCampaign: {
    method: 'POST',
    path: "/v1/public/creator-campaigns/{token}",
    pathParams: ["token"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  launchCampaignAds: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/ads/launch",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  likeInboxComment: {
    method: 'POST',
    path: "/v1/inbox/comments/{postId}/{commentId}/like",
    pathParams: ["commentId", "postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  likePost: {
    method: 'POST',
    path: "/v1/inbox/posts/{postId}/like",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  linkTrackingSiteAdAccount: {
    method: 'POST',
    path: "/v1/tracking-sites/ad-accounts/link",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  linkWhatsAppCatalog: {
    method: 'POST',
    path: "/v1/whatsapp/catalogs",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  listAccountCallAssets: {
    method: 'GET',
    path: "/v1/ads/accounts/call-assets",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAccountCallouts: {
    method: 'GET',
    path: "/v1/ads/accounts/callouts",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAccountGroups: {
    method: 'GET',
    path: "/v1/account-groups",
    pathParams: [],
    queryParams: ["cursor", "limit", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAccountSitelinks: {
    method: 'GET',
    path: "/v1/ads/accounts/sitelinks",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAccountSounds: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/sounds",
    pathParams: ["accountId"],
    queryParams: ["limit", "q", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAccountStructuredSnippets: {
    method: 'GET',
    path: "/v1/ads/accounts/structured-snippets",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAccounts: {
    method: 'GET',
    path: "/v1/accounts",
    pathParams: [],
    queryParams: ["cursor", "limit", "page", "platform", "profileId", "sort", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdAccountRuleAlerts: {
    method: 'GET',
    path: "/v1/ads/rules/alerts",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdAccountUserInvitationApprovals: {
    method: 'GET',
    path: "/v1/ads/accounts/user-invitations/pending-approvals",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdAccountUserInvitations: {
    method: 'GET',
    path: "/v1/ads/accounts/user-invitations",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdAccountUsers: {
    method: 'GET',
    path: "/v1/ads/accounts/users",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "businessId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdAccounts: {
    method: 'GET',
    path: "/v1/ads/accounts",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "limit", "live"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdAudiences: {
    method: 'GET',
    path: "/v1/ads/audiences",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "limit", "platform", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdCampaigns: {
    method: 'GET',
    path: "/v1/ads/campaigns",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "fromDate", "limit", "page", "profileId", "source", "status", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdCatalogFeedUploads: {
    method: 'GET',
    path: "/v1/ads/catalogs/{catalogId}/feeds/{feedId}/uploads",
    pathParams: ["catalogId", "feedId"],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdCatalogFeeds: {
    method: 'GET',
    path: "/v1/ads/catalogs/{catalogId}/feeds",
    pathParams: ["catalogId"],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdCatalogProductSets: {
    method: 'GET',
    path: "/v1/ads/catalogs/{catalogId}/product-sets",
    pathParams: ["catalogId"],
    queryParams: ["accountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdCatalogProducts: {
    method: 'GET',
    path: "/v1/ads/catalogs/{catalogId}/products",
    pathParams: ["catalogId"],
    queryParams: ["accountId", "after", "catalogAccountId", "limit", "retailerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdCatalogs: {
    method: 'GET',
    path: "/v1/ads/catalogs",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdChanges: {
    method: 'GET',
    path: "/v1/ads/changes",
    pathParams: [],
    queryParams: ["accountId", "createdBy", "cursor", "limit", "platform", "status", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdConversionAssociations: {
    method: 'GET',
    path: "/v1/ads/conversions/destinations/{destinationId}/associations",
    pathParams: ["destinationId"],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdConversionDestinations: {
    method: 'GET',
    path: "/v1/ads/conversions/destinations",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdConversionGoals: {
    method: 'GET',
    path: "/v1/ads/conversions/goals",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdCreatives: {
    method: 'GET',
    path: "/v1/ads/creatives",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "fields", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdCustomConversions: {
    method: 'GET',
    path: "/v1/ads/conversions/custom-conversions",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdGroupAssets: {
    method: 'GET',
    path: "/v1/ads/ad-sets/{adSetId}/assets",
    pathParams: ["adSetId"],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdImages: {
    method: 'GET',
    path: "/v1/ads/images",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "fields", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdKeywords: {
    method: 'GET',
    path: "/v1/ads/keywords",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "adSetId", "campaignId", "limit", "matchType", "negative", "pageToken", "search", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdLabels: {
    method: 'GET',
    path: "/v1/ads/labels",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdNegativeKeywordLists: {
    method: 'GET',
    path: "/v1/ads/accounts/negative-keyword-lists",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdPresets: {
    method: 'GET',
    path: "/v1/ads/presets",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "pageId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdRuleActivity: {
    method: 'GET',
    path: "/v1/ads/rules/activity",
    pathParams: [],
    queryParams: ["accountId", "cursor", "from", "limit", "ruleId", "to", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdRuleAlerts: {
    method: 'GET',
    path: "/v1/ads/rules/{ruleId}/alerts",
    pathParams: ["ruleId"],
    queryParams: ["cursor", "limit", "state"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdRuleRuns: {
    method: 'GET',
    path: "/v1/ads/rules/{ruleId}/runs",
    pathParams: ["ruleId"],
    queryParams: ["limit", "skip"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdRuleTemplates: {
    method: 'GET',
    path: "/v1/ads/rules/templates",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdRules: {
    method: 'GET',
    path: "/v1/ads/rules",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "limit", "skip"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdSets: {
    method: 'GET',
    path: "/v1/ads/ad-sets",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "adSetId", "campaignId", "limit", "page", "platform", "view"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdStudies: {
    method: 'GET',
    path: "/v1/ads/studies",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "fields", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdVideos: {
    method: 'GET',
    path: "/v1/ads/videos",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "fields", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAds: {
    method: 'GET',
    path: "/v1/ads",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "campaignId", "effectiveInstagramMediaId", "effectiveObjectStoryId", "fromDate", "limit", "page", "platformAdId", "profileId", "source", "status", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdsAlerts: {
    method: 'GET',
    path: "/v1/ads/alerts",
    pathParams: [],
    queryParams: ["accountId", "includeDismissed", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdsBusinessCenters: {
    method: 'GET',
    path: "/v1/ads/business-centers",
    pathParams: [],
    queryParams: ["accountId", "limit", "page"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdsByPerformance: {
    method: 'GET',
    path: "/v1/ads/performance",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "adSetId", "fromDate", "limit", "platform", "sortBy", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdsInstagramAccounts: {
    method: 'GET',
    path: "/v1/ads/instagram-accounts",
    pathParams: [],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdsInstagramPosts: {
    method: 'GET',
    path: "/v1/ads/instagram-posts",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "igUserId", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdsTikTokIdentities: {
    method: 'GET',
    path: "/v1/ads/tiktok-identities",
    pathParams: [],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdvertisableApplications: {
    method: 'GET',
    path: "/v1/ads/advertisable-applications",
    pathParams: [],
    queryParams: ["accountId", "adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdvertisingAccounts: {
    method: 'GET',
    path: "/v1/ads/management/accounts",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAdvertisingEntities: {
    method: 'GET',
    path: "/v1/ads/management/entities",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "cursor", "level", "limit", "parentId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAgentSkills: {
    method: 'GET',
    path: "/v1/skills",
    pathParams: [],
    queryParams: ["category", "q"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAiProviderKeys: {
    method: 'GET',
    path: "/v1/me/ai-providers",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAiProviders: {
    method: 'GET',
    path: "/v1/ai-providers",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAllowedRedirects: {
    method: 'GET',
    path: "/v1/connect/allowed-redirects",
    pathParams: [],
    queryParams: ["cursor", "limit", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listApiKeys: {
    method: 'GET',
    path: "/v1/api-keys",
    pathParams: [],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAppleAdsImpressionShare: {
    method: 'GET',
    path: "/v1/ads/apple/accounts/{accountId}/impression-share",
    pathParams: ["accountId"],
    queryParams: ["countryOrRegion", "endDate", "granularity", "limit", "offset", "orgId", "startDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAppleAdsKeywords: {
    method: 'GET',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns/{campaignId}/keywords",
    pathParams: ["accountId", "campaignId"],
    queryParams: ["adGroupId", "limit", "offset", "orgId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAppleAdsLowVolumeSearchTerms: {
    method: 'GET',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns/{campaignId}/low-volume-search-terms",
    pathParams: ["accountId", "campaignId"],
    queryParams: ["adGroupId", "endDate", "limit", "offset", "orgId", "startDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAppleAdsNegativeKeywords: {
    method: 'GET',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns/{campaignId}/ad-groups/{adGroupId}/negative-keywords",
    pathParams: ["accountId", "adGroupId", "campaignId"],
    queryParams: ["limit", "offset", "orgId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAppleAdsSearchTermPopularity: {
    method: 'GET',
    path: "/v1/ads/apple/accounts/{accountId}/search-term-popularity",
    pathParams: ["accountId"],
    queryParams: ["countryOrRegion", "limit", "offset", "orgId", "terms"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAuditLog: {
    method: 'GET',
    path: "/v1/audit-log",
    pathParams: [],
    queryParams: ["action", "createdFrom", "createdUntil", "cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAutomationActions: {
    method: 'GET',
    path: "/v1/automations/actions",
    pathParams: [],
    queryParams: ["accountId", "automationId", "cursor", "from", "limit", "to", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAutomationApprovals: {
    method: 'GET',
    path: "/v1/automations/{automationId}/approvals",
    pathParams: ["automationId"],
    queryParams: ["limit", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAutomationChecks: {
    method: 'GET',
    path: "/v1/automations/{automationId}/checks",
    pathParams: ["automationId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAutomationRuns: {
    method: 'GET',
    path: "/v1/automations/{automationId}/runs",
    pathParams: ["automationId"],
    queryParams: ["cursor", "limit", "since", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAutomationTemplates: {
    method: 'GET',
    path: "/v1/automations/templates",
    pathParams: [],
    queryParams: ["scope"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listAutomations: {
    method: 'GET',
    path: "/v1/automations",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "cursor", "kind", "limit", "q"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBalanceTopUps: {
    method: 'GET',
    path: "/v1/balance/topups",
    pathParams: [],
    queryParams: ["cursor", "kind", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBidStrategies: {
    method: 'GET',
    path: "/v1/ads/bid-strategies",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId", "fromDate", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBillingInvoices: {
    method: 'GET',
    path: "/v1/billing/invoices",
    pathParams: [],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBlogArticles: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/blogs/{blogId}/articles",
    pathParams: ["accountId", "blogId"],
    queryParams: ["cursor", "handle", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBlogDrafts: {
    method: 'GET',
    path: "/v1/blogs/{blogId}/drafts",
    pathParams: ["blogId"],
    queryParams: ["accountId", "cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBlogs: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/blogs",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBroadcastRecipients: {
    method: 'GET',
    path: "/v1/broadcasts/{broadcastId}/recipients",
    pathParams: ["broadcastId"],
    queryParams: ["limit", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBroadcasts: {
    method: 'GET',
    path: "/v1/broadcasts",
    pathParams: [],
    queryParams: ["limit", "platform", "profileId", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessAgentAllowlist: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/allowlist",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessAgentConnectorTools: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}/tools",
    pathParams: ["accountId", "connectorId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessAgentConnectors: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/connectors",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessAgentFaqs: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/faqs",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessAgentFiles: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/files",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessAgentSettings: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/settings",
    pathParams: ["accountId"],
    queryParams: ["agentId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessAgentSkills: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/skills",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessAgentUiSkills: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/ui-skills",
    pathParams: ["accountId"],
    queryParams: ["after", "before", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessAgentWebsites: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/websites",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listBusinessPartners: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-partners",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCalendarEventInstances: {
    method: 'GET',
    path: "/v1/calendar/events/{eventId}/instances",
    pathParams: ["eventId"],
    queryParams: ["accountId", "calendarId", "cursor", "from", "limit", "timezone", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCalendarEvents: {
    method: 'GET',
    path: "/v1/calendar/events",
    pathParams: [],
    queryParams: ["accountId", "calendarId", "cursor", "expandRecurring", "from", "icalUid", "limit", "location", "showCancelled", "sortOrder", "timezone", "title", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCalendars: {
    method: 'GET',
    path: "/v1/calendar/calendars",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCalls: {
    method: 'GET',
    path: "/v1/calls",
    pathParams: [],
    queryParams: ["direction", "limit", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignAssets: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/assets",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignDrafts: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/drafts",
    pathParams: ["campaignId"],
    queryParams: ["limit", "participantId", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignLedger: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/ledger",
    pathParams: ["campaignId"],
    queryParams: ["kind", "limit", "participantId", "skip"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignManagerProfiles: {
    method: 'GET',
    path: "/v1/connect/campaignmanager360/profiles",
    pathParams: [],
    queryParams: ["pendingDataToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignNegativeKeywordLists: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/negative-keyword-lists",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignNegativeKeywords: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/negative-keywords",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignOrders: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/orders",
    pathParams: ["campaignId"],
    queryParams: ["limit", "skip"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignParticipants: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/participants",
    pathParams: ["campaignId"],
    queryParams: ["limit", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignPayables: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/payables",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignResultConversionActions: {
    method: 'GET',
    path: "/v1/ads/campaign-results/conversion-actions",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignResultMetrics: {
    method: 'GET',
    path: "/v1/ads/campaign-results/metrics",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignResults: {
    method: 'GET',
    path: "/v1/ads/campaign-results",
    pathParams: [],
    queryParams: ["campaignIds", "cursor", "fromDate", "limit", "model", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignSamples: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/samples",
    pathParams: ["campaignId"],
    queryParams: ["limit", "participantId", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCampaignSubmissions: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/submissions",
    pathParams: ["campaignId"],
    queryParams: ["flag", "limit", "order", "participantId", "platform", "q", "skip", "sort", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listChangelog: {
    method: 'GET',
    path: "/v1/changelog",
    pathParams: [],
    queryParams: ["before", "cursor", "impact", "limit", "platform", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommentAutomationLogs: {
    method: 'GET',
    path: "/v1/comment-automations/{automationId}/logs",
    pathParams: ["automationId"],
    queryParams: ["limit", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommentAutomations: {
    method: 'GET',
    path: "/v1/comment-automations",
    pathParams: [],
    queryParams: ["isActive", "limit", "profileId", "skip"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceCatalogSyncs: {
    method: 'GET',
    path: "/v1/commerce/catalog-syncs",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceChannels: {
    method: 'GET',
    path: "/v1/commerce/channels",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceCollectionMetafields: {
    method: 'GET',
    path: "/v1/commerce/collections/{collectionId}/metafields",
    pathParams: ["collectionId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceCollections: {
    method: 'GET',
    path: "/v1/commerce/collections",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceCustomers: {
    method: 'GET',
    path: "/v1/commerce/customers",
    pathParams: [],
    queryParams: ["accountId", "cursor", "email", "limit", "phone", "search"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceDiscounts: {
    method: 'GET',
    path: "/v1/commerce/discounts",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceInventory: {
    method: 'GET',
    path: "/v1/commerce/inventory",
    pathParams: [],
    queryParams: ["accountId", "productId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceLocations: {
    method: 'GET',
    path: "/v1/commerce/locations",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceMarkets: {
    method: 'GET',
    path: "/v1/commerce/markets",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceMenus: {
    method: 'GET',
    path: "/v1/commerce/menus",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceMetaobjectDefinitions: {
    method: 'GET',
    path: "/v1/commerce/metaobject-definitions",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceMetaobjects: {
    method: 'GET',
    path: "/v1/commerce/metaobjects",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceOrders: {
    method: 'GET',
    path: "/v1/commerce/orders",
    pathParams: [],
    queryParams: ["accountId", "createdAfter", "createdBefore", "cursor", "customerId", "email", "limit", "number", "updatedAfter"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommercePages: {
    method: 'GET',
    path: "/v1/commerce/pages",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommercePriceLists: {
    method: 'GET',
    path: "/v1/commerce/price-lists",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceProductMetafields: {
    method: 'GET',
    path: "/v1/commerce/products/{productId}/metafields",
    pathParams: ["productId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceProducts: {
    method: 'GET',
    path: "/v1/commerce/products",
    pathParams: [],
    queryParams: ["accountId", "collectionId", "cursor", "limit", "query", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCommerceRedirects: {
    method: 'GET',
    path: "/v1/commerce/redirects",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listConnectCustomDomains: {
    method: 'GET',
    path: "/v1/connect/custom-domains",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listConnectedApps: {
    method: 'GET',
    path: "/v1/me/connected-apps",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listConnectionInvites: {
    method: 'GET',
    path: "/v1/connections/invites",
    pathParams: [],
    queryParams: ["cursor", "limit", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listContactGroups: {
    method: 'GET',
    path: "/v1/contacts/groups",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listContactTags: {
    method: 'GET',
    path: "/v1/contacts/tags",
    pathParams: [],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listContacts: {
    method: 'GET',
    path: "/v1/contacts",
    pathParams: [],
    queryParams: ["cursor", "isSubscribed", "limit", "profileId", "search", "skip", "tag", "tags"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listContentAssets: {
    method: 'GET',
    path: "/v1/assets",
    pathParams: [],
    queryParams: ["folder", "kind", "limit", "offset", "profileId", "search", "tag"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listConversationLabels: {
    method: 'GET',
    path: "/v1/inbox/conversations/{conversationId}/labels",
    pathParams: ["conversationId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listConversionActions: {
    method: 'GET',
    path: "/v1/ads/conversions/actions",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listConversionAssociations: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/conversion-destinations/{destinationId}/associations",
    pathParams: ["accountId", "destinationId"],
    queryParams: ["adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listConversionAuditMonitors: {
    method: 'GET',
    path: "/v1/conversion-audit/monitors",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listConversionDestinations: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/conversion-destinations",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCreatorCampaignAdLaunches: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/ad-launches",
    pathParams: ["campaignId"],
    queryParams: ["cursor", "identity", "limit", "status", "submissionId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCreatorCampaignReferralCodes: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/referral-codes",
    pathParams: ["campaignId"],
    queryParams: ["cursor", "limit", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCreatorCampaignSubmissionAds: {
    method: 'GET',
    path: "/v1/creator-campaigns/{campaignId}/submission-ads",
    pathParams: ["campaignId"],
    queryParams: ["cursor", "limit", "participantId", "platform", "submissionId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCreatorCampaigns: {
    method: 'GET',
    path: "/v1/creator-campaigns",
    pathParams: [],
    queryParams: ["limit", "profileId", "q", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCrmDeals: {
    method: 'GET',
    path: "/v1/crm/{accountId}/deals",
    pathParams: ["accountId"],
    queryParams: ["cursor", "includeRaw", "limit", "properties", "stage", "updatedSince"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCrmOwners: {
    method: 'GET',
    path: "/v1/crm/{accountId}/owners",
    pathParams: ["accountId"],
    queryParams: ["cursor", "includeRaw", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCustomConversionGoals: {
    method: 'GET',
    path: "/v1/ads/conversions/custom-goals",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCustomConversions: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/custom-conversions",
    pathParams: ["accountId"],
    queryParams: ["adAccountId", "after", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listCustomFields: {
    method: 'GET',
    path: "/v1/custom-fields",
    pathParams: [],
    queryParams: ["cursor", "limit", "profileId", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listDiscordGuildMembers: {
    method: 'GET',
    path: "/v1/discord/guilds/{guildId}/members",
    pathParams: ["guildId"],
    queryParams: ["accountId", "after", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listDiscordGuildRoles: {
    method: 'GET',
    path: "/v1/discord/guilds/{guildId}/roles",
    pathParams: ["guildId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listDiscordPinnedMessages: {
    method: 'GET',
    path: "/v1/discord/channels/{channelId}/pins",
    pathParams: ["channelId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listDiscordScheduledEvents: {
    method: 'GET',
    path: "/v1/discord/guilds/{guildId}/events",
    pathParams: ["guildId"],
    queryParams: ["accountId", "withUserCount"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEmailDrafts: {
    method: 'GET',
    path: "/v1/email/drafts",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEmailFolders: {
    method: 'GET',
    path: "/v1/email/folders",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEmailLabels: {
    method: 'GET',
    path: "/v1/email/labels",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEmailMessages: {
    method: 'GET',
    path: "/v1/email/messages",
    pathParams: [],
    queryParams: ["accountId", "after", "anyEmail", "bcc", "before", "cc", "cursor", "folder", "from", "hasAttachment", "limit", "searchQueryNative", "sortOrder", "starred", "subject", "to", "unread"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEmailSendAs: {
    method: 'GET',
    path: "/v1/email/send-as",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEmailSharedMailboxes: {
    method: 'GET',
    path: "/v1/email/shared-mailboxes",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEmailSignatures: {
    method: 'GET',
    path: "/v1/email/signatures",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEmailThreads: {
    method: 'GET',
    path: "/v1/email/threads",
    pathParams: [],
    queryParams: ["accountId", "after", "anyEmail", "bcc", "before", "cc", "cursor", "folder", "from", "hasAttachment", "limit", "searchQueryNative", "sortOrder", "starred", "subject", "to", "unread"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEventDestinations: {
    method: 'GET',
    path: "/v1/events/destinations",
    pathParams: [],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEventNames: {
    method: 'GET',
    path: "/v1/events/names",
    pathParams: [],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listEvents: {
    method: 'GET',
    path: "/v1/events",
    pathParams: [],
    queryParams: ["campaignId", "cursor", "deliveryStatus", "eventName", "from", "fromAd", "limit", "platform", "profileId", "source", "to"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listExternalPosts: {
    method: 'GET',
    path: "/v1/external-posts",
    pathParams: [],
    queryParams: ["accountId", "limit", "page"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listFacebookAlbums: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/facebook-albums",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listFacebookBlockedUsers: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/facebook-blocked-users",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listFacebookPages: {
    method: 'GET',
    path: "/v1/connect/facebook/select-page",
    pathParams: [],
    queryParams: ["profileId", "tempToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listFacebookTaggedPosts: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/facebook-tagged-posts",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listFacebookVisitorPosts: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/facebook-visitor-posts",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listFiles: {
    method: 'GET',
    path: "/v1/files",
    pathParams: [],
    queryParams: ["accountId", "cursor", "folderId", "limit", "q"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listFormLeads: {
    method: 'GET',
    path: "/v1/ads/lead-forms/{formId}/leads",
    pathParams: ["formId"],
    queryParams: ["accountId", "cursor", "limit", "since"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listForwardingRules: {
    method: 'GET',
    path: "/v1/events/forwarding-rules",
    pathParams: [],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGohighlevelAudienceSyncs: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gohighlevel-audiences",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleAnalyticsProperties: {
    method: 'GET',
    path: "/v1/connect/googleanalytics/properties",
    pathParams: [],
    queryParams: ["pendingDataToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleAssetGroups: {
    method: 'GET',
    path: "/v1/ads/campaigns/{campaignId}/asset-groups",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleBusinessCategories: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-categories",
    pathParams: ["accountId"],
    queryParams: ["languageCode", "pageToken", "query", "regionCode"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleBusinessLocations: {
    method: 'GET',
    path: "/v1/connect/googlebusiness/locations",
    pathParams: [],
    queryParams: ["pendingDataToken", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleBusinessMedia: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-media",
    pathParams: ["accountId"],
    queryParams: ["locationId", "pageSize", "pageToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleBusinessPlaceActions: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/gmb-place-actions",
    pathParams: ["accountId"],
    queryParams: ["locationId", "pageSize", "pageToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleBusinessPosts: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/google-business-posts",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleBusinessReviews: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/google-business-reviews",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit", "orderBy"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleBusinessSearchKeywords: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/google-business-search-keywords",
    pathParams: ["accountId"],
    queryParams: ["cursor", "endMonth", "limit", "startMonth"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleRecommendations: {
    method: 'GET',
    path: "/v1/ads/recommendations",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "campaignId", "customerId", "types"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleSearchConsoleSitemaps: {
    method: 'GET',
    path: "/v1/analytics/googlesearchconsole/sitemaps",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listGoogleSearchConsoleSites: {
    method: 'GET',
    path: "/v1/connect/googlesearchconsole/sites",
    pathParams: [],
    queryParams: ["pendingDataToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listHighDemandPeriods: {
    method: 'GET',
    path: "/v1/ads/high-demand-periods",
    pathParams: [],
    queryParams: ["accountId", "adSetId", "after", "campaignId", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listHubSpotContactProperties: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/hubspot-settings/contact-properties",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listImessageAudience: {
    method: 'GET',
    path: "/v1/imessage/audience",
    pathParams: [],
    queryParams: ["accountId", "limit", "search", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listImessageAvailableNumbers: {
    method: 'GET',
    path: "/v1/imessage/senders/available-numbers",
    pathParams: [],
    queryParams: ["region"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listImessageSandboxContacts: {
    method: 'GET',
    path: "/v1/imessage/sandbox/contacts",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listImessageSenderOrders: {
    method: 'GET',
    path: "/v1/imessage/senders/order",
    pathParams: [],
    queryParams: ["includeCanceled"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listImessageSenders: {
    method: 'GET',
    path: "/v1/imessage/senders",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInboxComments: {
    method: 'GET',
    path: "/v1/inbox/comments",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit", "minComments", "platform", "profileId", "since", "sortBy", "sortOrder"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInboxConversationAnalytics: {
    method: 'GET',
    path: "/v1/analytics/inbox/conversations",
    pathParams: [],
    queryParams: ["accountId", "fromDate", "limit", "order", "page", "platform", "profileId", "sortBy", "source", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInboxConversations: {
    method: 'GET',
    path: "/v1/inbox/conversations",
    pathParams: [],
    queryParams: ["accountId", "cursor", "folder", "limit", "platform", "profileId", "sortOrder", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInboxLabels: {
    method: 'GET',
    path: "/v1/inbox/labels",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInboxMentions: {
    method: 'GET',
    path: "/v1/inbox/mentions",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit", "profileId", "sortOrder"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInboxReviews: {
    method: 'GET',
    path: "/v1/inbox/reviews",
    pathParams: [],
    queryParams: ["accountId", "cursor", "hasReply", "limit", "maxRating", "minRating", "platform", "profileId", "sortBy", "sortOrder"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInstagramCollaborationInvites: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/collaboration-invites",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInstagramLiveMedia: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/live-media",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInstagramMediaCollaborators: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/media/{mediaId}/collaborators",
    pathParams: ["accountId", "mediaId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInstagramPages: {
    method: 'GET',
    path: "/v1/connect/instagram/select-account",
    pathParams: [],
    queryParams: ["profileId", "tempToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInstagramStories: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/stories",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInstagramTaggedMedia: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/tags",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listInvitations: {
    method: 'GET',
    path: "/v1/team/invitations",
    pathParams: [],
    queryParams: ["cursor", "limit", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listJobs: {
    method: 'GET',
    path: "/v1/jobs",
    pathParams: [],
    queryParams: ["cursor", "kind", "limit", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listLeadForms: {
    method: 'GET',
    path: "/v1/ads/lead-forms",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "cursor", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listLeads: {
    method: 'GET',
    path: "/v1/ads/leads",
    pathParams: [],
    queryParams: ["accountId", "cursor", "formId", "limit", "platform", "since"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listLinkedInOrganizations: {
    method: 'GET',
    path: "/v1/connect/linkedin/organizations",
    pathParams: [],
    queryParams: ["orgIds", "tempToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listLocalServicesLeadConversations: {
    method: 'GET',
    path: "/v1/ads/local-services/leads/{leadId}/conversations",
    pathParams: ["leadId"],
    queryParams: ["accountId", "customerId", "pageToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listLocalServicesLeads: {
    method: 'GET',
    path: "/v1/ads/local-services/leads",
    pathParams: [],
    queryParams: ["accountId", "chargedOnly", "customerId", "fromDate", "leadStatus", "leadType", "pageToken", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listLogs: {
    method: 'GET',
    path: "/v1/logs",
    pathParams: [],
    queryParams: ["accountId", "account_id", "apiKeyId", "api_key_id", "cursor", "days", "errorCode", "from", "limit", "method", "platform", "profileId", "requestId", "request_id", "route", "source", "status", "statusCode", "status_code", "to", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listMetaAdsAuthorizations: {
    method: 'GET',
    path: "/v1/ads/authorizations",
    pathParams: [],
    queryParams: ["cursor", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listMetaAdsBindings: {
    method: 'GET',
    path: "/v1/ads/connections",
    pathParams: [],
    queryParams: ["cursor", "limit", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listMetaBusinessUsers: {
    method: 'GET',
    path: "/v1/ads/businesses/users",
    pathParams: [],
    queryParams: ["accountId", "businessId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listMetaBusinesses: {
    method: 'GET',
    path: "/v1/ads/businesses",
    pathParams: [],
    queryParams: ["accountId", "after", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listMetaSavedAudiences: {
    method: 'GET',
    path: "/v1/ads/saved-audiences",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listOAuthApps: {
    method: 'GET',
    path: "/v1/connect/oauth-apps",
    pathParams: [],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listOperations: {
    method: 'GET',
    path: "/v1/operations",
    pathParams: [],
    queryParams: ["cursor", "limit", "method", "q", "tag"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listOrgConnectionUsers: {
    method: 'GET',
    path: "/v1/org-connections/{orgConnectionId}/users",
    pathParams: ["orgConnectionId"],
    queryParams: ["cursor"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listOrgConnections: {
    method: 'GET',
    path: "/v1/org-connections",
    pathParams: [],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPageUsers: {
    method: 'GET',
    path: "/v1/ads/page-users",
    pathParams: [],
    queryParams: ["accountId", "businessId", "pageId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPartnershipAdContent: {
    method: 'GET',
    path: "/v1/ads/partnership-content",
    pathParams: [],
    queryParams: ["accountId", "creatorUsername", "onlyAllowlisted", "postUrl"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPartnershipAdPermissions: {
    method: 'GET',
    path: "/v1/ads/partnership-permissions",
    pathParams: [],
    queryParams: ["accountId", "creatorUsername"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPartnershipBoostAccess: {
    method: 'GET',
    path: "/v1/ads/partnership-boost-access",
    pathParams: [],
    queryParams: ["accountId", "mediaId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPartnershipCreatorPosts: {
    method: 'GET',
    path: "/v1/ads/partnership-creator-posts",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPaymentMethods: {
    method: 'GET',
    path: "/v1/billing/payment-methods",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPendingConnectionResources: {
    method: 'GET',
    path: "/v1/connect/pending/{id}/resources",
    pathParams: ["id"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPhoneNumberCountries: {
    method: 'GET',
    path: "/v1/phone-numbers/countries",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPhoneNumbers: {
    method: 'GET',
    path: "/v1/phone-numbers",
    pathParams: [],
    queryParams: ["profileId", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPinterestBoardSections: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/pinterest-board-sections",
    pathParams: ["accountId"],
    queryParams: ["boardId", "cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPinterestBoardsForSelection: {
    method: 'GET',
    path: "/v1/connect/pinterest/select-board",
    pathParams: [],
    queryParams: ["profileId", "tempToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPlatforms: {
    method: 'GET',
    path: "/v1/platforms",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPostAuthenticity: {
    method: 'GET',
    path: "/v1/analytics/authenticity",
    pathParams: [],
    queryParams: ["limit", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPostLogs: {
    method: 'GET',
    path: "/v1/logs/posts/{postId}",
    pathParams: ["postId"],
    queryParams: ["cursor", "limit", "platform", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPostTemplates: {
    method: 'GET',
    path: "/v1/post-templates",
    pathParams: [],
    queryParams: ["limit", "offset", "profileId", "search", "tag"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listPosts: {
    method: 'GET',
    path: "/v1/posts",
    pathParams: [],
    queryParams: ["accountId", "cursor", "dateFrom", "dateTo", "fromDate", "includeHidden", "limit", "offset", "page", "platform", "profileId", "search", "sort", "sortBy", "source", "status", "tags", "toDate", "updatedSince"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listProducts: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/products",
    pathParams: ["accountId"],
    queryParams: ["collectionId", "cursor", "limit", "query", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listProfiles: {
    method: 'GET',
    path: "/v1/profiles",
    pathParams: [],
    queryParams: ["cursor", "includeOverLimit", "limit", "name", "skip", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listQueueSlots: {
    method: 'GET',
    path: "/v1/queue/slots",
    pathParams: [],
    queryParams: ["all", "profileId", "queueId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listQueues: {
    method: 'GET',
    path: "/v1/queues",
    pathParams: [],
    queryParams: ["cursor", "limit", "profileId", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listRssFeedItems: {
    method: 'GET',
    path: "/v1/rss-feeds/{feedId}/items",
    pathParams: ["feedId"],
    queryParams: ["limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listRssFeeds: {
    method: 'GET',
    path: "/v1/rss-feeds",
    pathParams: [],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listScheduledEmails: {
    method: 'GET',
    path: "/v1/email/messages/scheduled",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listScimResourceTypes: {
    method: 'GET',
    path: "/v1/scim/v2/ResourceTypes",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listScimSchemas: {
    method: 'GET',
    path: "/v1/scim/v2/Schemas",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listScimTokens: {
    method: 'GET',
    path: "/v1/sso/scim-tokens",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listScimUsers: {
    method: 'GET',
    path: "/v1/scim/v2/Users",
    pathParams: [],
    queryParams: ["count", "filter", "startIndex"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSequenceEnrollments: {
    method: 'GET',
    path: "/v1/sequences/{sequenceId}/enrollments",
    pathParams: ["sequenceId"],
    queryParams: ["limit", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSequences: {
    method: 'GET',
    path: "/v1/sequences",
    pathParams: [],
    queryParams: ["limit", "profileId", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSessions: {
    method: 'GET',
    path: "/v1/auth/sessions",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSharedBudgets: {
    method: 'GET',
    path: "/v1/ads/shared-budgets",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSipTrunks: {
    method: 'GET',
    path: "/v1/phone-numbers/sip-trunks",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSlackChannels: {
    method: 'GET',
    path: "/v1/connect/slack",
    pathParams: [],
    queryParams: ["headless", "oauthAppId", "pendingDataToken", "profileId", "redirect_url"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSlackMembers: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/slack-members",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSmsBrands: {
    method: 'GET',
    path: "/v1/sms/brands",
    pathParams: [],
    queryParams: ["country", "displayName", "entityType", "page", "recordsPerPage"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSmsCampaigns: {
    method: 'GET',
    path: "/v1/sms/campaigns",
    pathParams: [],
    queryParams: ["brandId", "page", "recordsPerPage"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSmsCarrierOptOuts: {
    method: 'GET',
    path: "/v1/sms/carrier-opt-outs",
    pathParams: [],
    queryParams: ["cursor", "from", "limit", "phoneNumberId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSmsMessages: {
    method: 'GET',
    path: "/v1/sms/messages",
    pathParams: [],
    queryParams: ["cursor", "limit", "profileId", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSmsOptOuts: {
    method: 'GET',
    path: "/v1/sms/opt-outs",
    pathParams: [],
    queryParams: ["format", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSmsSenderIds: {
    method: 'GET',
    path: "/v1/sms/sender-ids",
    pathParams: [],
    queryParams: ["messagingProfileId", "pageNumber", "pageSize"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSnapchatProfiles: {
    method: 'GET',
    path: "/v1/connect/snapchat/select-profile",
    pathParams: [],
    queryParams: ["profileId", "tempToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listSupportAnswers: {
    method: 'GET',
    path: "/v1/support/runs",
    pathParams: [],
    queryParams: ["cursor", "limit", "threadId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTagManagerContainers: {
    method: 'GET',
    path: "/v1/tracking-sites/tag-manager-containers",
    pathParams: [],
    queryParams: ["accountId", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTeamJoinRequests: {
    method: 'GET',
    path: "/v1/team/join-requests",
    pathParams: [],
    queryParams: ["cursor", "limit", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTeamMembers: {
    method: 'GET',
    path: "/v1/team/members",
    pathParams: [],
    queryParams: ["cursor", "limit", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTeamWebhookDeliveries: {
    method: 'GET',
    path: "/v1/webhook-deliveries",
    pathParams: [],
    queryParams: ["cursor", "event", "limit", "status", "webhookId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  listThreadsAuthoredReplies: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/threads-replies",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listThreadsPendingReplies: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/threads-posts/{postId}/pending-replies",
    pathParams: ["accountId", "postId"],
    queryParams: ["approvalStatus", "cursor", "limit", "reverse"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listThreadsPostConversation: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/threads-posts/{postId}/conversation",
    pathParams: ["accountId", "postId"],
    queryParams: ["cursor", "limit", "reverse"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listThreadsPostReplies: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/threads-posts/{postId}/replies",
    pathParams: ["accountId", "postId"],
    queryParams: ["cursor", "limit", "reverse"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTikTokAdPixels: {
    method: 'GET',
    path: "/v1/ads/pixels",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "advertiserId", "code"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTikTokCommercialMusic: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tiktok/commercial-music",
    pathParams: ["accountId"],
    queryParams: ["countryCode"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTikTokPublicVideos: {
    method: 'GET',
    path: "/v1/analytics/tiktok/videos",
    pathParams: [],
    queryParams: ["accountId", "cursor", "maxCount"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTikTokSmartPlusReviews: {
    method: 'GET',
    path: "/v1/ads/tiktok-smart-plus-reviews",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "includeDeleted", "maxAgeSeconds", "page", "pageSize"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingLinks: {
    method: 'GET',
    path: "/v1/tracking-links",
    pathParams: [],
    queryParams: ["cursor", "limit", "profileId", "siteId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingSiteAdAccounts: {
    method: 'GET',
    path: "/v1/tracking-sites/ad-accounts",
    pathParams: [],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingSiteAdClicks: {
    method: 'GET',
    path: "/v1/tracking-sites/{siteId}/ad-clicks",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingSiteRecentHits: {
    method: 'GET',
    path: "/v1/tracking-sites/{siteId}/recent-hits",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingSiteSeenEvents: {
    method: 'GET',
    path: "/v1/tracking-sites/{siteId}/seen-events",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingSites: {
    method: 'GET',
    path: "/v1/tracking-sites",
    pathParams: [],
    queryParams: ["cursor", "limit", "profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingTagAdvertiserDefinedEvents: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags/advertiser-defined-events",
    pathParams: ["accountId"],
    queryParams: ["adAccountId", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingTagEvents: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/events",
    pathParams: ["accountId", "tagId"],
    queryParams: ["adAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingTagPartners: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/partners",
    pathParams: ["accountId", "tagId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingTagSharedAccounts: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/shared-accounts",
    pathParams: ["accountId", "tagId"],
    queryParams: ["platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingTagUsers: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/users",
    pathParams: ["accountId", "tagId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingTags: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tracking-tags",
    pathParams: ["accountId"],
    queryParams: ["adAccountId", "after", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listTrackingWindows: {
    method: 'GET',
    path: "/v1/analytics/tracking",
    pathParams: [],
    queryParams: ["accountId", "limit", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listUsers: {
    method: 'GET',
    path: "/v1/users",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listValueRuleSets: {
    method: 'GET',
    path: "/v1/ads/value-rule-sets",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "after", "limit", "platform"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listVoiceCalls: {
    method: 'GET',
    path: "/v1/voice/calls",
    pathParams: [],
    queryParams: ["direction", "limit", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWebhookDeliveries: {
    method: 'GET',
    path: "/v1/webhooks/{id}/logs",
    pathParams: ["id"],
    queryParams: ["cursor", "limit", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  listWebhookEndpoints: {
    method: 'GET',
    path: "/v1/webhooks",
    pathParams: [],
    queryParams: ["cursor", "limit", "sort"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  listWhatsAppAccountEvents: {
    method: 'GET',
    path: "/v1/whatsapp/account-events",
    pathParams: [],
    queryParams: ["accountId", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppCalls: {
    method: 'GET',
    path: "/v1/whatsapp/calls",
    pathParams: [],
    queryParams: ["accountId", "before", "direction", "limit", "since", "status", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppCatalogs: {
    method: 'GET',
    path: "/v1/whatsapp/catalogs",
    pathParams: [],
    queryParams: ["accountId", "catalogAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppConversions: {
    method: 'GET',
    path: "/v1/whatsapp/conversions",
    pathParams: [],
    queryParams: ["accountId", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppFlowResponses: {
    method: 'GET',
    path: "/v1/whatsapp/flow-responses",
    pathParams: [],
    queryParams: ["accountId", "flowId", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppFlowVersions: {
    method: 'GET',
    path: "/v1/whatsapp/flows/{flowId}/versions",
    pathParams: ["flowId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppFlows: {
    method: 'GET',
    path: "/v1/whatsapp/flows",
    pathParams: [],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppGroupChats: {
    method: 'GET',
    path: "/v1/whatsapp/wa-groups",
    pathParams: [],
    queryParams: ["accountId", "after", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppGroupJoinRequests: {
    method: 'GET',
    path: "/v1/whatsapp/wa-groups/{groupId}/join-requests",
    pathParams: ["groupId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppNumberCountries: {
    method: 'GET',
    path: "/v1/whatsapp/phone-numbers/countries",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppPhoneNumbers: {
    method: 'GET',
    path: "/v1/connect/whatsapp/select-phone-number",
    pathParams: [],
    queryParams: ["profileId", "tempToken"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWhatsAppSandboxSessions: {
    method: 'GET',
    path: "/v1/whatsapp/sandbox/sessions",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWorkflowExecutionEvents: {
    method: 'GET',
    path: "/v1/workflows/{workflowId}/executions/{executionId}/events",
    pathParams: ["executionId", "workflowId"],
    queryParams: ["limit", "skip"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWorkflowExecutions: {
    method: 'GET',
    path: "/v1/workflows/{workflowId}/executions",
    pathParams: ["workflowId"],
    queryParams: ["limit", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWorkflowVersions: {
    method: 'GET',
    path: "/v1/workflows/{workflowId}/versions",
    pathParams: ["workflowId"],
    queryParams: ["limit", "skip"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWorkflows: {
    method: 'GET',
    path: "/v1/workflows",
    pathParams: [],
    queryParams: ["limit", "profileId", "skip", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  listWorkspaces: {
    method: 'GET',
    path: "/v1/workspaces",
    pathParams: [],
    queryParams: ["limit", "skip"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  login: {
    method: 'POST',
    path: "/v1/auth/login",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  logout: {
    method: 'POST',
    path: "/v1/auth/logout",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  lookupLinkedInOrganization: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/organization-lookups",
    pathParams: ["accountId"],
    queryParams: ["organizationId", "url", "vanityName"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  lookupSmsNumber: {
    method: 'GET',
    path: "/v1/sms/lookup",
    pathParams: [],
    queryParams: ["number"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  manageAccountSubscription: {
    method: 'POST',
    path: "/v1/billing/subscription/portal",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  markConversationRead: {
    method: 'POST',
    path: "/v1/inbox/conversations/{conversationId}/read",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  moveAccountToProfile: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  moveCampaignParticipant: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/participants/{participantId}/move",
    pathParams: ["campaignId", "participantId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  moveWhatsAppNumberToProfile: {
    method: 'PATCH',
    path: "/v1/whatsapp/phone-numbers/{id}/profile",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  onboardBusinessAgent: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/onboard",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  openCliDeviceAuth: {
    method: 'POST',
    path: "/v1/auth/cli/open",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  openTrackingWindow: {
    method: 'POST',
    path: "/v1/analytics/tracking",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  orderImessageSender: {
    method: 'POST',
    path: "/v1/imessage/senders/order",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  parkAccounts: {
    method: 'POST',
    path: "/v1/accounts/park",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  patchAccountGroup: {
    method: 'PATCH',
    path: "/v1/account-groups/{groupId}",
    pathParams: ["groupId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  patchPostLegacy: {
    method: 'PATCH',
    path: "/v1/posts/{postId}",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  patchProfile: {
    method: 'PATCH',
    path: "/v1/profiles/{profileId}",
    pathParams: ["profileId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  patchScimUser: {
    method: 'PATCH',
    path: "/v1/scim/v2/Users/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  pauseAutomation: {
    method: 'POST',
    path: "/v1/automations/{automationId}/pause",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  pauseCreatorCampaign: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/pause",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  pauseProfilePublishing: {
    method: 'POST',
    path: "/v1/profiles/{profileId}/pause",
    pathParams: ["profileId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  pauseSequence: {
    method: 'POST',
    path: "/v1/sequences/{sequenceId}/pause",
    pathParams: ["sequenceId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  pauseWorkflow: {
    method: 'POST',
    path: "/v1/workflows/{workflowId}/pause",
    pathParams: ["workflowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  pinDiscordMessage: {
    method: 'PUT',
    path: "/v1/discord/channels/{channelId}/pins/{messageId}",
    pathParams: ["channelId", "messageId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  pinInboxComment: {
    method: 'POST',
    path: "/v1/inbox/comments/{postId}/{commentId}/pin",
    pathParams: ["commentId", "postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  pinPost: {
    method: 'POST',
    path: "/v1/posts/{postId}/pin",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  pollCliDeviceAuth: {
    method: 'GET',
    path: "/v1/auth/cli/poll",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  pollRssFeed: {
    method: 'POST',
    path: "/v1/rss-feeds/{feedId}/poll",
    pathParams: ["feedId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  prepareMedia: {
    method: 'POST',
    path: "/v1/media/prepare",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  presignCreatorDraftUpload: {
    method: 'POST',
    path: "/v1/public/creator-campaigns/{token}/drafts/upload",
    pathParams: ["token"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  presignMedia: {
    method: 'POST',
    path: "/v1/media/presign",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  previewAdRule: {
    method: 'POST',
    path: "/v1/ads/rules/{ruleId}/preview",
    pathParams: ["ruleId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  previewAutomation: {
    method: 'POST',
    path: "/v1/automations/{automationId}/preview",
    pathParams: ["automationId"],
    queryParams: ["limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  previewAutomationDraft: {
    method: 'POST',
    path: "/v1/automations/preview",
    pathParams: [],
    queryParams: ["limit"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  previewBalanceTopUp: {
    method: 'POST',
    path: "/v1/balance/topups/preview",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  previewQueue: {
    method: 'GET',
    path: "/v1/queue/preview",
    pathParams: [],
    queryParams: ["count", "profileId", "queueId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  previewShopifyInstallClaim: {
    method: 'POST',
    path: "/v1/connect/shopify/installs/preview",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  publishWhatsAppFlow: {
    method: 'POST',
    path: "/v1/whatsapp/flows/{flowId}/publish",
    pathParams: ["flowId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  purchasePhoneNumber: {
    method: 'POST',
    path: "/v1/phone-numbers/purchase",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  purchaseWhatsAppPhoneNumber: {
    method: 'POST',
    path: "/v1/whatsapp/phone-numbers/purchase",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  purgeInboxConversations: {
    method: 'POST',
    path: "/v1/inbox/purge",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  putAiProviderCredential: {
    method: 'PUT',
    path: "/v1/ai-providers/{provider}",
    pathParams: ["provider"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  putSsoConnection: {
    method: 'PUT',
    path: "/v1/sso",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  queryAdInsights: {
    method: 'GET',
    path: "/v1/ads/insights",
    pathParams: [],
    queryParams: ["accountId", "actionAttributionWindows", "actionBreakdowns", "actionReportTime", "after", "breakdowns", "datePreset", "fields", "filtering", "fromDate", "level", "limit", "objectId", "platform", "timeIncrement", "toDate", "useUnifiedAttributionSetting"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  queryGoogleAds: {
    method: 'POST',
    path: "/v1/metrics/platform-queries/google-ads",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  queryGoogleAnalytics: {
    method: 'POST',
    path: "/v1/metrics/platform-queries/google-analytics",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  queryGoogleSearchConsoleSearchAnalytics: {
    method: 'POST',
    path: "/v1/analytics/googlesearchconsole/search-analytics",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  queryMetaAds: {
    method: 'POST',
    path: "/v1/metrics/platform-queries/meta-ads",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  queryTikTokAds: {
    method: 'POST',
    path: "/v1/metrics/platform-queries/tiktok-ads",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  raiseCreatorCampaignBudget: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/budget",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  rankAdsInAdSet: {
    method: 'GET',
    path: "/v1/ads/ad-sets/{adSetId}/ranking",
    pathParams: ["adSetId"],
    queryParams: ["accountId", "adAccountId", "fromDate", "limit", "platform", "sortBy", "toDate"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  readBusinessAgentEvals: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/business-agent/evals",
    pathParams: ["accountId"],
    queryParams: ["evalIds", "jobId", "summaryIds"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  readConnectAttempt: {
    method: 'POST',
    path: "/v1/connect/result",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  rebindMetaAdsBinding: {
    method: 'POST',
    path: "/v1/ads/connections/{id}/rebind",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  receiveTelegramIncoming: {
    method: 'POST',
    path: "/v1/incoming/telegram/{bindingId}",
    pathParams: ["bindingId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  recoverCreatorPortalLinks: {
    method: 'POST',
    path: "/v1/public/creator-campaigns/recover-link",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  recyclePost: {
    method: 'POST',
    path: "/v1/posts/{id}/recycle",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  redeliverWebhookEvent: {
    method: 'POST',
    path: "/v1/webhooks/logs/redeliver",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
    apiKeyScope: 'full-profile-coverage',
  },
  refreshBusinessAgentConnectorTools: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}/refresh-tools",
    pathParams: ["accountId", "connectorId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  regenerateRecoveryCodes: {
    method: 'POST',
    path: "/v1/auth/two-factor/recovery-codes",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  register: {
    method: 'POST',
    path: "/v1/auth/register",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  registerImessageSender: {
    method: 'POST',
    path: "/v1/imessage/senders",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  registerOAuthClient: {
    method: 'POST',
    path: "/oauth/register",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  registerWhatsAppNumber: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/whatsapp/register",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  reinstateCampaignParticipant: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/participants/{participantId}/reinstate",
    pathParams: ["campaignId", "participantId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  rejectAutomationApproval: {
    method: 'POST',
    path: "/v1/automations/{automationId}/approvals/{approvalId}/reject",
    pathParams: ["approvalId", "automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  rejectCampaignDraft: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/drafts/{draftId}/reject",
    pathParams: ["campaignId", "draftId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  rejectCampaignSubmission: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/submissions/{submissionId}/reject",
    pathParams: ["campaignId", "submissionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  rejectPost: {
    method: 'POST',
    path: "/v1/posts/{postId}/reject",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  rejectWhatsAppGroupJoinRequests: {
    method: 'DELETE',
    path: "/v1/whatsapp/wa-groups/{groupId}/join-requests",
    pathParams: ["groupId"],
    queryParams: ["accountId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  releaseConversationAutomationHold: {
    method: 'POST',
    path: "/v1/inbox/conversations/{conversationId}/automation-hold/release",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  releasePhoneNumber: {
    method: 'DELETE',
    path: "/v1/phone-numbers/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  releaseWhatsAppPhoneNumber: {
    method: 'DELETE',
    path: "/v1/whatsapp/phone-numbers/{phoneNumberId}",
    pathParams: ["phoneNumberId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  remediatePhoneNumber: {
    method: 'POST',
    path: "/v1/phone-numbers/{id}/remediate",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  remediateWhatsAppNumber: {
    method: 'POST',
    path: "/v1/whatsapp/phone-numbers/{id}/remediate",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  removeAccountCallAsset: {
    method: 'DELETE',
    path: "/v1/ads/accounts/call-assets",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "assetId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeAccountCallout: {
    method: 'DELETE',
    path: "/v1/ads/accounts/callouts",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "assetId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeAccountSitelink: {
    method: 'DELETE',
    path: "/v1/ads/accounts/sitelinks",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "assetId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeAccountStructuredSnippet: {
    method: 'DELETE',
    path: "/v1/ads/accounts/structured-snippets",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "assetId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeAdAccountUser: {
    method: 'DELETE',
    path: "/v1/ads/accounts/users",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "userId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeAdAudienceUsers: {
    method: 'DELETE',
    path: "/v1/ads/audiences/{audienceId}/users",
    pathParams: ["audienceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  removeAdConversionAssociations: {
    method: 'DELETE',
    path: "/v1/ads/conversions/destinations/{destinationId}/associations",
    pathParams: ["destinationId"],
    queryParams: ["accountId", "adAccountId", "campaignIds"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeAdGroupAssets: {
    method: 'DELETE',
    path: "/v1/ads/ad-sets/{adSetId}/assets",
    pathParams: ["adSetId"],
    queryParams: ["accountId", "adAccountId", "adGroupAssetResourceNames", "assetResourceNames", "customerId", "stage"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeAdKeyword: {
    method: 'DELETE',
    path: "/v1/ads/keywords/{keywordId}",
    pathParams: ["keywordId"],
    queryParams: ["accountId", "adAccountId", "customerId", "stage"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeAdLabel: {
    method: 'DELETE',
    path: "/v1/ads/labels/{labelId}",
    pathParams: ["labelId"],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeBookmark: {
    method: 'DELETE',
    path: "/v1/twitter/bookmark",
    pathParams: [],
    queryParams: ["accountId", "tweetId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeBusinessAgentAllowlistEntry: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-agent/allowlist/{entryId}",
    pathParams: ["accountId", "entryId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeCampaignAssets: {
    method: 'DELETE',
    path: "/v1/ads/campaigns/{campaignId}/assets",
    pathParams: ["campaignId"],
    queryParams: ["accountId", "adAccountId", "assetResourceNames", "campaignAssetResourceNames", "customerId", "stage"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeCampaignParticipant: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/participants/{participantId}/remove",
    pathParams: ["campaignId", "participantId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeCommerceProductImages: {
    method: 'DELETE',
    path: "/v1/commerce/products/{productId}/images",
    pathParams: ["productId"],
    queryParams: ["accountId", "imageIds"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeConversationLabel: {
    method: 'DELETE',
    path: "/v1/inbox/conversations/{conversationId}/labels/{labelId}",
    pathParams: ["conversationId", "labelId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeConversionAssociations: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/conversion-destinations/{destinationId}/associations",
    pathParams: ["accountId", "destinationId"],
    queryParams: ["adAccountId", "campaignIds"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeCreatorAccount: {
    method: 'DELETE',
    path: "/v1/public/creator-campaigns/{token}/accounts/{accountId}",
    pathParams: ["accountId", "token"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeCustomConversionGoal: {
    method: 'DELETE',
    path: "/v1/ads/conversions/custom-goals/{goalId}",
    pathParams: ["goalId"],
    queryParams: ["accountId", "adAccountId", "customerId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeDiscordMemberRole: {
    method: 'DELETE',
    path: "/v1/discord/guilds/{guildId}/members/{userId}/roles/{roleId}",
    pathParams: ["guildId", "roleId", "userId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeGoogleAssetGroup: {
    method: 'DELETE',
    path: "/v1/ads/campaigns/{campaignId}/asset-groups/{assetGroupId}",
    pathParams: ["assetGroupId", "campaignId"],
    queryParams: ["accountId", "adAccountId", "customerId", "validateOnly"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeImessageGroupParticipant: {
    method: 'DELETE',
    path: "/v1/imessage/groups/{conversationId}/participants",
    pathParams: ["conversationId"],
    queryParams: ["accountId", "contact"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeImessageSandboxContact: {
    method: 'DELETE',
    path: "/v1/imessage/sandbox/contacts/{contactId}",
    pathParams: ["contactId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeMessageReaction: {
    method: 'DELETE',
    path: "/v1/inbox/conversations/{conversationId}/messages/{messageId}/reactions",
    pathParams: ["conversationId", "messageId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removePageUser: {
    method: 'DELETE',
    path: "/v1/ads/page-users",
    pathParams: [],
    queryParams: ["accountId", "pageId", "userId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removePartnershipApprovedCreator: {
    method: 'DELETE',
    path: "/v1/ads/partnership-approved-creators",
    pathParams: [],
    queryParams: ["accountId", "creatorUsername"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeTeamMember: {
    method: 'DELETE',
    path: "/v1/team/members/{userId}",
    pathParams: ["userId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeTrackingTagFromStore: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/install",
    pathParams: ["accountId", "tagId"],
    queryParams: ["adAccountId", "storeAccountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeTrackingTagSharedAccount: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/shared-accounts",
    pathParams: ["accountId", "tagId"],
    queryParams: ["adAccountId", "platform"],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  removeTrackingTagUser: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/users/{userId}",
    pathParams: ["accountId", "tagId", "userId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeUser: {
    method: 'DELETE',
    path: "/v1/users/{userId}",
    pathParams: ["userId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  removeUsersFromAdAudience: {
    method: 'DELETE',
    path: "/v1/ads/audiences/{audienceId}/users",
    pathParams: ["audienceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  removeWhatsAppGroupParticipants: {
    method: 'DELETE',
    path: "/v1/whatsapp/wa-groups/{groupId}/participants",
    pathParams: ["groupId"],
    queryParams: ["accountId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  reopenCampaignSubmission: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/submissions/{submissionId}/reopen",
    pathParams: ["campaignId", "submissionId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  reorderCommerceCollectionProducts: {
    method: 'POST',
    path: "/v1/commerce/collections/{collectionId}/reorder",
    pathParams: ["collectionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  reorderCommerceProductImages: {
    method: 'POST',
    path: "/v1/commerce/products/{productId}/images/reorder",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replaceAdAudienceCompanies: {
    method: 'POST',
    path: "/v1/ads/audiences/{audienceId}/companies",
    pathParams: ["audienceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replaceAdNegativeKeywordListKeywords: {
    method: 'PUT',
    path: "/v1/ads/accounts/negative-keyword-lists/{listId}/keywords",
    pathParams: ["listId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replaceBusinessAgentBudget: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/business-agent/budget",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replaceBusinessAgentBusinessInformation: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/business-agent/business-information",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replaceCampaignNegativeKeywordLists: {
    method: 'PUT',
    path: "/v1/ads/campaigns/{campaignId}/negative-keyword-lists",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replaceCampaignNegativeKeywords: {
    method: 'PUT',
    path: "/v1/ads/campaigns/{campaignId}/negative-keywords",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replaceGoogleListingGroupFilters: {
    method: 'PUT',
    path: "/v1/ads/campaigns/{campaignId}/asset-groups/{assetGroupId}/listing-group-filters",
    pathParams: ["assetGroupId", "campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replaceScimUser: {
    method: 'PUT',
    path: "/v1/scim/v2/Users/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replyEmailMessage: {
    method: 'POST',
    path: "/v1/email/messages/{messageId}/reply",
    pathParams: ["messageId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replyToAdComment: {
    method: 'POST',
    path: "/v1/ads/{adId}/comments/{commentId}/reply",
    pathParams: ["adId", "commentId"],
    queryParams: ["accountId", "since", "until"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replyToGoogleBusinessReview: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-reviews/{reviewId}/reply",
    pathParams: ["accountId", "reviewId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replyToInboxPost: {
    method: 'POST',
    path: "/v1/inbox/comments/{postId}",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replyToInboxReview: {
    method: 'POST',
    path: "/v1/inbox/reviews/{reviewId}/reply",
    pathParams: ["reviewId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  replyToMention: {
    method: 'POST',
    path: "/v1/inbox/mentions/reply",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  requestCampaignDraftRevision: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/drafts/{draftId}/request-revision",
    pathParams: ["campaignId", "draftId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  requestCreatorSample: {
    method: 'POST',
    path: "/v1/public/creator-campaigns/{token}/samples",
    pathParams: ["token"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  requestTeamDeactivation: {
    method: 'POST',
    path: "/v1/team/deactivation-request",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  requestWhatsAppVerificationCode: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/whatsapp/request-code",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  resendCampaignParticipantInvite: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/participants/{participantId}/resend-invite",
    pathParams: ["campaignId", "participantId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  reserveImessageAvailableNumber: {
    method: 'POST',
    path: "/v1/imessage/senders/available-numbers/{numberId}/reserve",
    pathParams: ["numberId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  reserveRfPrediction: {
    method: 'POST',
    path: "/v1/ads/rf-predictions/{predictionId}/reserve",
    pathParams: ["predictionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  resetBusinessAgentBusinessInformation: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-agent/business-information",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  resetPassword: {
    method: 'POST',
    path: "/v1/auth/reset-password",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  resolveMediaUploadLink: {
    method: 'POST',
    path: "/v1/media/upload-links/resolve",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  respondToInstagramCollaborationInvite: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/instagram/collaboration-invites/{mediaId}",
    pathParams: ["accountId", "mediaId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  restageAdChange: {
    method: 'POST',
    path: "/v1/ads/changes/{changeId}/restage",
    pathParams: ["changeId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  restateEvent: {
    method: 'PATCH',
    path: "/v1/events/{eventId}",
    pathParams: ["eventId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  restoreWorkflowVersion: {
    method: 'POST',
    path: "/v1/workflows/{workflowId}/versions/{version}/restore",
    pathParams: ["version", "workflowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  resumeHeldTarget: {
    method: 'POST',
    path: "/v1/posts/{postId}/targets/{targetId}/held-decisions/{decisionId}/resume",
    pathParams: ["decisionId", "postId", "targetId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  resumeProfilePublishing: {
    method: 'POST',
    path: "/v1/profiles/{profileId}/resume",
    pathParams: ["profileId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  resyncPageWebhookSubscription: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/webhook-subscription",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  retractEvent: {
    method: 'DELETE',
    path: "/v1/events/{eventId}",
    pathParams: ["eventId"],
    queryParams: ["profileId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  retryPost: {
    method: 'POST',
    path: "/v1/posts/{postId}/retry",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  retryTrackingSiteInstall: {
    method: 'POST',
    path: "/v1/tracking-sites/{siteId}/retry-install",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  retweetPost: {
    method: 'POST',
    path: "/v1/twitter/retweet",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  reviewPost: {
    method: 'POST',
    path: "/v1/posts/{postId}/review",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  revokeAdAccountUserInvitation: {
    method: 'DELETE',
    path: "/v1/ads/accounts/user-invitations",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "invitationId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  revokeApiKey: {
    method: 'DELETE',
    path: "/v1/api-keys/{keyId}",
    pathParams: ["keyId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  revokeBusinessPartner: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/business-partners",
    pathParams: ["accountId"],
    queryParams: ["businessId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  revokeConnectedApp: {
    method: 'DELETE',
    path: "/v1/me/connected-apps/{clientId}",
    pathParams: ["clientId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  revokeInvitation: {
    method: 'DELETE',
    path: "/v1/team/invitations/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  revokeOAuthToken: {
    method: 'POST',
    path: "/oauth/revoke",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  revokeOtherSessions: {
    method: 'POST',
    path: "/v1/auth/sessions/revoke-others",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  revokeScimToken: {
    method: 'DELETE',
    path: "/v1/sso/scim-tokens/{tokenId}",
    pathParams: ["tokenId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  revokeSession: {
    method: 'DELETE',
    path: "/v1/auth/sessions/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  rotateSipTrunkCredentials: {
    method: 'POST',
    path: "/v1/phone-numbers/sip-trunks/{id}/rotate-credentials",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  rotateTrackingLinkPostbackToken: {
    method: 'POST',
    path: "/v1/tracking-links/{linkId}/rotate-postback-token",
    pathParams: ["linkId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  rotateTrackingSiteKey: {
    method: 'POST',
    path: "/v1/tracking-sites/{siteId}/rotate-key",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  rsvpCalendarEvent: {
    method: 'POST',
    path: "/v1/calendar/events/{eventId}/rsvp",
    pathParams: ["eventId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  runBusinessAgentConnectorTool: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}/tools/{toolId}/run",
    pathParams: ["accountId", "connectorId", "toolId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  runCommerceCatalogSync: {
    method: 'POST',
    path: "/v1/commerce/catalog-syncs/{syncId}/run",
    pathParams: ["syncId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  runGoogleAnalyticsRealtimeReport: {
    method: 'POST',
    path: "/v1/analytics/googleanalytics/realtime",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  runGoogleAnalyticsReport: {
    method: 'POST',
    path: "/v1/analytics/googleanalytics/report",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  scheduleBroadcast: {
    method: 'POST',
    path: "/v1/broadcasts/{broadcastId}/schedule",
    pathParams: ["broadcastId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  scheduleEmailMessage: {
    method: 'POST',
    path: "/v1/email/scheduled-messages",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  searchAdInterests: {
    method: 'GET',
    path: "/v1/ads/interests",
    pathParams: [],
    queryParams: ["accountId", "q"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchAdLibrary: {
    method: 'GET',
    path: "/v1/ads/library",
    pathParams: [],
    queryParams: ["accountId", "adType", "advertiser", "after", "countries", "fields", "includeMedia", "languages", "limit", "mediaType", "pageIds", "platform", "platforms", "q", "searchType", "since", "status", "until"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchAdTargeting: {
    method: 'GET',
    path: "/v1/ads/targeting/search",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "countryCode", "dimension", "geoType", "limit", "platform", "q"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchAppleAdsGeoLocations: {
    method: 'GET',
    path: "/v1/ads/apple/accounts/{accountId}/geo",
    pathParams: ["accountId"],
    queryParams: ["countryCode", "entity", "limit", "offset", "orgId", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchAvailablePhoneNumbers: {
    method: 'GET',
    path: "/v1/phone-numbers/available",
    pathParams: [],
    queryParams: ["contains", "country", "limit", "locality", "prefix", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchAvailableWhatsAppNumbers: {
    method: 'GET',
    path: "/v1/whatsapp/phone-numbers/available",
    pathParams: [],
    queryParams: ["contains", "country", "limit", "locality", "prefix", "type"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchConversations: {
    method: 'GET',
    path: "/v1/conversations/search",
    pathParams: [],
    queryParams: ["accountId", "cursor", "limit", "platform", "q", "status"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchCrmContacts: {
    method: 'GET',
    path: "/v1/crm/{accountId}/contacts/search",
    pathParams: ["accountId"],
    queryParams: ["cursor", "email", "includeRaw", "limit", "phone", "properties", "q"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchDiscordGuildMembers: {
    method: 'GET',
    path: "/v1/discord/guilds/{guildId}/members/search",
    pathParams: ["guildId"],
    queryParams: ["accountId", "limit", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchGoogleBusinessLocations: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-locations/search",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  searchInboxConversations: {
    method: 'GET',
    path: "/v1/inbox/conversations/search",
    pathParams: [],
    queryParams: ["accountId", "cursor", "direction", "limit", "platform", "profileId", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchInstagramAudio: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/audio",
    pathParams: ["accountId"],
    queryParams: ["audioType", "q"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchInstagramHashtag: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/instagram/hashtag-search",
    pathParams: ["accountId"],
    queryParams: ["hashtag", "limit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchReddit: {
    method: 'GET',
    path: "/v1/reddit/search",
    pathParams: [],
    queryParams: ["accountId", "after", "limit", "q", "restrict_sr", "sort", "subreddit"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchRedditSubreddits: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/reddit-subreddits",
    pathParams: ["accountId"],
    queryParams: ["cursor", "limit", "query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchSocialLocations: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/locations/search",
    pathParams: ["accountId"],
    queryParams: ["latitude", "limit", "longitude", "q"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchTikTokLocations: {
    method: 'GET',
    path: "/v1/accounts/{accountId}/tiktok/locations",
    pathParams: ["accountId"],
    queryParams: ["query"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  searchTweets: {
    method: 'GET',
    path: "/v1/twitter/search",
    pathParams: [],
    queryParams: ["accountId", "cursor", "endTime", "limit", "query", "sinceId", "sortOrder", "startTime", "untilId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  selectCampaignManagerProfile: {
    method: 'POST',
    path: "/v1/connect/campaignmanager360/select-profile",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  selectFacebookPage: {
    method: 'POST',
    path: "/v1/connect/facebook/select-page",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  selectGoogleAnalyticsProperty: {
    method: 'POST',
    path: "/v1/connect/googleanalytics/select-property",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  selectGoogleBusinessLocation: {
    method: 'POST',
    path: "/v1/connect/googlebusiness/select-location",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  selectGoogleSearchConsoleSite: {
    method: 'POST',
    path: "/v1/connect/googlesearchconsole/select-site",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  selectInstagramAccount: {
    method: 'POST',
    path: "/v1/connect/instagram/select-account",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  selectLinkedInOrganization: {
    method: 'POST',
    path: "/v1/connect/linkedin/select-organization",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  selectPinterestBoard: {
    method: 'POST',
    path: "/v1/connect/pinterest/select-board",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  selectSnapchatProfile: {
    method: 'POST',
    path: "/v1/connect/snapchat/select-profile",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendBroadcast: {
    method: 'POST',
    path: "/v1/broadcasts/{broadcastId}/send",
    pathParams: ["broadcastId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  sendBusinessAgentEvent: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/events",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendBusinessAgentTestMessage: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/test-messages",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendCommerceDraftOrderInvoice: {
    method: 'POST',
    path: "/v1/commerce/draft-orders/{draftOrderId}/invoice",
    pathParams: ["draftOrderId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendConversions: {
    method: 'POST',
    path: "/v1/ads/conversions",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendDiscordDirectMessage: {
    method: 'POST',
    path: "/v1/discord/dms",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendEmailDraft: {
    method: 'POST',
    path: "/v1/email/drafts/{draftId}/send",
    pathParams: ["draftId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendEmailMessage: {
    method: 'POST',
    path: "/v1/email/messages",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendEvents: {
    method: 'POST',
    path: "/v1/events",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendGohighlevelPastWonDeals: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gohighlevel-won-deals-backfill",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  sendInboxMessage: {
    method: 'POST',
    path: "/v1/inbox/conversations/{conversationId}/messages",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendPrivateReplyToComment: {
    method: 'POST',
    path: "/v1/inbox/comments/{postId}/{commentId}/private-reply",
    pathParams: ["commentId", "postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendSms: {
    method: 'POST',
    path: "/v1/sms/messages",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendTrackingSiteInstallEmail: {
    method: 'POST',
    path: "/v1/tracking-sites/{siteId}/install-email",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendTypingIndicator: {
    method: 'POST',
    path: "/v1/inbox/conversations/{conversationId}/typing",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendWebhookTest: {
    method: 'POST',
    path: "/v1/webhooks/{id}/test",
    pathParams: ["id"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
    apiKeyScope: 'full-profile-coverage',
  },
  sendWhatsAppConversion: {
    method: 'POST',
    path: "/v1/whatsapp/conversions",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  sendWhatsAppFlowMessage: {
    method: 'POST',
    path: "/v1/whatsapp/flows/send",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setAiProviderKey: {
    method: 'PUT',
    path: "/v1/me/ai-providers/{provider}",
    pathParams: ["provider"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setBusinessAgentConnectorCredentials: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}/credentials",
    pathParams: ["accountId", "connectorId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setCampaignResultEvents: {
    method: 'PUT',
    path: "/v1/ads/campaign-results/events",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setCampaignResultMetric: {
    method: 'PUT',
    path: "/v1/ads/campaign-results/metrics/{key}",
    pathParams: ["key"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setCampaignResultProfit: {
    method: 'PUT',
    path: "/v1/ads/campaign-results/profit",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setCommentModeration: {
    method: 'POST',
    path: "/v1/inbox/comments/{postId}/{commentId}/moderation",
    pathParams: ["commentId", "postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setCommerceCollectionMetafields: {
    method: 'PUT',
    path: "/v1/commerce/collections/{collectionId}/metafields",
    pathParams: ["collectionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setCommerceDiscountActive: {
    method: 'POST',
    path: "/v1/commerce/discounts/{discountId}/state",
    pathParams: ["discountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setCommercePriceListPrices: {
    method: 'PUT',
    path: "/v1/commerce/price-lists/{priceListId}/prices",
    pathParams: ["priceListId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setCommerceProductMetafields: {
    method: 'PUT',
    path: "/v1/commerce/products/{productId}/metafields",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setContactFieldValue: {
    method: 'PUT',
    path: "/v1/contacts/{contactId}/fields/{slug}",
    pathParams: ["contactId", "slug"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setConversationThreadControl: {
    method: 'POST',
    path: "/v1/inbox/conversations/{conversationId}/thread-control",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setCreatorSparkCode: {
    method: 'PUT',
    path: "/v1/public/creator-campaigns/{token}/submissions/{submissionId}/spark-code",
    pathParams: ["submissionId", "token"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setImessageSubscription: {
    method: 'POST',
    path: "/v1/imessage/audience/subscription",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setInstagramIceBreakers: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/instagram-ice-breakers",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setMessengerGetStarted: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/messenger-get-started",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setMessengerGreeting: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/messenger-greeting",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setMessengerIceBreakers: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/messenger-ice-breakers",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setMessengerMenu: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/messenger-menu",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setPartnershipAdPermission: {
    method: 'POST',
    path: "/v1/ads/partnership-permissions",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setPartnershipBoostAccess: {
    method: 'POST',
    path: "/v1/ads/partnership-boost-access",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setPostCommentsEnabled: {
    method: 'POST',
    path: "/v1/posts/{postId}/comments-enabled",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setRedditDefaultSubreddit: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/reddit-subreddits",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setRedditPostFlair: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/reddit-flairs",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setTagNewAds: {
    method: 'PUT',
    path: "/v1/ads/campaign-results/tag-new-ads",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setTelegramCommands: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/telegram-commands",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setWhatsAppConversationalAutomation: {
    method: 'POST',
    path: "/v1/whatsapp/conversational-automation",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setWhatsAppFlowsEncryptionKey: {
    method: 'POST',
    path: "/v1/whatsapp/flows/encryption-key",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  setWhatsappBusinessUsername: {
    method: 'POST',
    path: "/v1/whatsapp/business-profile/username",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  settleCampaignParticipant: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/participants/{participantId}/settle",
    pathParams: ["campaignId", "participantId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  shipCampaignSample: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/samples/{sampleId}/ship",
    pathParams: ["campaignId", "sampleId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  shuffleQueue: {
    method: 'POST',
    path: "/v1/queues/{queueId}/shuffle",
    pathParams: ["queueId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  startAccountSubscription: {
    method: 'POST',
    path: "/v1/billing/subscription/checkout",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  startBusinessAgentEvalRun: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/evals",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  startCreatorConnect: {
    method: 'POST',
    path: "/v1/public/creator-campaigns/{token}/connect",
    pathParams: ["token"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  startGohighlevelAudienceSync: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gohighlevel-audiences",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  startGoogleAuth: {
    method: 'POST',
    path: "/v1/auth/google/start",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  startGoogleBusinessVerification: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gmb-verifications",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  startMicrosoftAdminConsent: {
    method: 'GET',
    path: "/v1/connect/microsoft/admin-consent",
    pathParams: [],
    queryParams: ["accountId", "redirectUrl"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  startSsoLogin: {
    method: 'POST',
    path: "/v1/auth/sso/start",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  startTwoFactorEnrollment: {
    method: 'POST',
    path: "/v1/auth/two-factor/enrollment",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  startWhatsAppCallerIdVerification: {
    method: 'POST',
    path: "/v1/phone-numbers/{id}/whatsapp/caller-id-verification",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  stopGohighlevelAudienceSync: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/gohighlevel-audiences/{syncId}",
    pathParams: ["accountId", "syncId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  submitCreatorDraft: {
    method: 'POST',
    path: "/v1/public/creator-campaigns/{token}/drafts",
    pathParams: ["token"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  submitCreatorPost: {
    method: 'POST',
    path: "/v1/public/creator-campaigns/{token}/submissions",
    pathParams: ["token"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  submitFeedback: {
    method: 'POST',
    path: "/v1/feedback",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  submitPhoneNumberKyc: {
    method: 'POST',
    path: "/v1/phone-numbers/kyc",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  submitPostForApproval: {
    method: 'POST',
    path: "/v1/posts/{postId}/submit-for-approval",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  submitWhatsAppNumberKyc: {
    method: 'POST',
    path: "/v1/whatsapp/phone-numbers/kyc",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  suggestInboxReply: {
    method: 'POST',
    path: "/v1/inbox/conversations/{conversationId}/suggest-reply",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  suspendCampaignParticipant: {
    method: 'POST',
    path: "/v1/creator-campaigns/{campaignId}/participants/{participantId}/suspend",
    pathParams: ["campaignId", "participantId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  syncExternalPosts: {
    method: 'POST',
    path: "/v1/posts/sync-external",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  takeOverAutomation: {
    method: 'POST',
    path: "/v1/automations/{automationId}/take-over",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  takeOverWorkflow: {
    method: 'POST',
    path: "/v1/workflows/{workflowId}/take-over",
    pathParams: ["workflowId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  terminateWhatsAppCall: {
    method: 'POST',
    path: "/v1/whatsapp/calls/{callId}/terminate",
    pathParams: ["callId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  testAutomation: {
    method: 'POST',
    path: "/v1/automations/{automationId}/test",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  testCustomEndpoint: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/custom-endpoint/test",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  testOAuthApp: {
    method: 'POST',
    path: "/v1/connect/oauth-apps/{appId}/test",
    pathParams: ["appId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  testWebhook: {
    method: 'POST',
    path: "/v1/webhooks/test",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
    apiKeyScope: 'full-profile-coverage',
  },
  transferVoiceCall: {
    method: 'POST',
    path: "/v1/voice/calls/{id}/transfer",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  trashEmailMessage: {
    method: 'DELETE',
    path: "/v1/email/messages/{messageId}",
    pathParams: ["messageId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  trashFile: {
    method: 'DELETE',
    path: "/v1/files/{fileId}",
    pathParams: ["fileId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  triggerApiCallWorkflow: {
    method: 'POST',
    path: "/v1/workflows/{workflowId}/trigger",
    pathParams: ["workflowId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  triggerWorkflow: {
    method: 'POST',
    path: "/v1/workflows/{workflowId}/executions",
    pathParams: ["workflowId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  unblockFacebookUser: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/facebook-blocked-users",
    pathParams: ["accountId"],
    queryParams: ["psid", "userId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unblockWhatsAppUsers: {
    method: 'DELETE',
    path: "/v1/whatsapp/block-users",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  undoAdRuleActivity: {
    method: 'POST',
    path: "/v1/ads/rules/activity/{activityId}/undo",
    pathParams: ["activityId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  undoRetweet: {
    method: 'DELETE',
    path: "/v1/twitter/retweet",
    pathParams: [],
    queryParams: ["accountId", "tweetId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unenrollContact: {
    method: 'DELETE',
    path: "/v1/sequences/{sequenceId}/enroll/{contactId}",
    pathParams: ["contactId", "sequenceId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unfollowUser: {
    method: 'DELETE',
    path: "/v1/twitter/follow",
    pathParams: [],
    queryParams: ["accountId", "targetUserId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unhideInboxComment: {
    method: 'DELETE',
    path: "/v1/inbox/comments/{postId}/{commentId}/hide",
    pathParams: ["commentId", "postId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unhideThreadsReply: {
    method: 'DELETE',
    path: "/v1/accounts/{accountId}/threads-replies/{replyId}/hidden",
    pathParams: ["accountId", "replyId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unlikeInboxComment: {
    method: 'DELETE',
    path: "/v1/inbox/comments/{postId}/{commentId}/like",
    pathParams: ["commentId", "postId"],
    queryParams: ["accountId", "likeUri"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unlikePost: {
    method: 'DELETE',
    path: "/v1/inbox/posts/{postId}/like",
    pathParams: ["postId"],
    queryParams: ["accountId", "likeUri"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unlinkWhatsAppCatalog: {
    method: 'DELETE',
    path: "/v1/whatsapp/catalogs",
    pathParams: [],
    queryParams: ["accountId", "catalogAccountId", "catalogId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unparkAccounts: {
    method: 'POST',
    path: "/v1/accounts/unpark",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  unpinDiscordMessage: {
    method: 'DELETE',
    path: "/v1/discord/channels/{channelId}/pins/{messageId}",
    pathParams: ["channelId", "messageId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unpinInboxComment: {
    method: 'DELETE',
    path: "/v1/inbox/comments/{postId}/{commentId}/pin",
    pathParams: ["commentId", "postId"],
    queryParams: ["accountId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  unpinPost: {
    method: 'POST',
    path: "/v1/posts/{postId}/unpin",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  unpublishPost: {
    method: 'POST',
    path: "/v1/posts/{postId}/unpublish",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  unscheduleBlogArticles: {
    method: 'POST',
    path: "/v1/blogs/{blogId}/articles/unschedule",
    pathParams: ["blogId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  updateAccount: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAccountCallAssets: {
    method: 'PUT',
    path: "/v1/ads/accounts/call-assets",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAccountCallouts: {
    method: 'PUT',
    path: "/v1/ads/accounts/callouts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAccountGroup: {
    method: 'PUT',
    path: "/v1/account-groups/{groupId}",
    pathParams: ["groupId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAccountSitelinks: {
    method: 'PUT',
    path: "/v1/ads/accounts/sitelinks",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAccountStructuredSnippets: {
    method: 'PUT',
    path: "/v1/ads/accounts/structured-snippets",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAd: {
    method: 'PUT',
    path: "/v1/ads/{adId}",
    pathParams: ["adId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdAccount: {
    method: 'PATCH',
    path: "/v1/ads/accounts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdAccountManagerLink: {
    method: 'PATCH',
    path: "/v1/ads/accounts/manager-links",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdAudience: {
    method: 'PUT',
    path: "/v1/ads/audiences/{audienceId}",
    pathParams: ["audienceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdCampaign: {
    method: 'PUT',
    path: "/v1/ads/campaigns/{campaignId}",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdCampaignStatus: {
    method: 'PUT',
    path: "/v1/ads/campaigns/{campaignId}/status",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdCatalogProduct: {
    method: 'PUT',
    path: "/v1/ads/catalogs/{catalogId}/products/{productId}",
    pathParams: ["catalogId", "productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdCatalogProductSet: {
    method: 'PUT',
    path: "/v1/ads/catalogs/{catalogId}/product-sets/{productSetId}",
    pathParams: ["catalogId", "productSetId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdChange: {
    method: 'PATCH',
    path: "/v1/ads/changes/{changeId}",
    pathParams: ["changeId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  updateAdConversionDestination: {
    method: 'PATCH',
    path: "/v1/ads/conversions/destinations/{destinationId}",
    pathParams: ["destinationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdConversionGoals: {
    method: 'PATCH',
    path: "/v1/ads/conversions/goals",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdCreative: {
    method: 'PUT',
    path: "/v1/ads/creatives/{creativeId}",
    pathParams: ["creativeId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdGroupAssets: {
    method: 'PUT',
    path: "/v1/ads/ad-sets/{adSetId}/assets",
    pathParams: ["adSetId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdKeyword: {
    method: 'PATCH',
    path: "/v1/ads/keywords/{keywordId}",
    pathParams: ["keywordId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdLabel: {
    method: 'PATCH',
    path: "/v1/ads/labels/{labelId}",
    pathParams: ["labelId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdNegativeKeywordList: {
    method: 'PUT',
    path: "/v1/ads/accounts/negative-keyword-lists/{listId}",
    pathParams: ["listId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdRule: {
    method: 'PATCH',
    path: "/v1/ads/rules/{ruleId}",
    pathParams: ["ruleId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdSet: {
    method: 'PUT',
    path: "/v1/ads/ad-sets/{adSetId}",
    pathParams: ["adSetId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdSetStatus: {
    method: 'PUT',
    path: "/v1/ads/ad-sets/{adSetId}/status",
    pathParams: ["adSetId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdStatus: {
    method: 'PUT',
    path: "/v1/ads/{adId}/status",
    pathParams: ["adId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdTrackingTags: {
    method: 'PATCH',
    path: "/v1/ads/{adId}/tracking-tags",
    pathParams: ["adId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAdvertisingEntity: {
    method: 'PATCH',
    path: "/v1/ads/management/entities",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "entityId", "level"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAiAutomationSettings: {
    method: 'PUT',
    path: "/v1/ai-automation",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAiProviderFallback: {
    method: 'PATCH',
    path: "/v1/me/ai-providers",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAppleAdsAdGroup: {
    method: 'PUT',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns/{campaignId}/ad-groups/{adGroupId}",
    pathParams: ["accountId", "adGroupId", "campaignId"],
    queryParams: ["orgId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAppleAdsKeywords: {
    method: 'PUT',
    path: "/v1/ads/apple/accounts/{accountId}/campaigns/{campaignId}/ad-groups/{adGroupId}/keywords",
    pathParams: ["accountId", "adGroupId", "campaignId"],
    queryParams: ["orgId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAutoRecharge: {
    method: 'PATCH',
    path: "/v1/balance/auto-recharge",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAutoUpgrade: {
    method: 'PATCH',
    path: "/v1/user/auto-upgrade",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAutomation: {
    method: 'PATCH',
    path: "/v1/automations/{automationId}",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAutomationAdAccountControls: {
    method: 'PATCH',
    path: "/v1/automations/controls/ad-accounts",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAutomationControls: {
    method: 'PATCH',
    path: "/v1/automations/controls",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateAutomationTemplate: {
    method: 'PATCH',
    path: "/v1/automations/templates/{templateId}",
    pathParams: ["templateId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBidStrategy: {
    method: 'PATCH',
    path: "/v1/ads/bid-strategies/{strategyId}",
    pathParams: ["strategyId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBillingDetails: {
    method: 'PATCH',
    path: "/v1/billing/details",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBlog: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/blogs/{blogId}",
    pathParams: ["accountId", "blogId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBlogArticle: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/blogs/{blogId}/articles/{articleId}",
    pathParams: ["accountId", "articleId", "blogId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBlueskySettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/bluesky-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBroadcast: {
    method: 'PATCH',
    path: "/v1/broadcasts/{broadcastId}",
    pathParams: ["broadcastId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBusinessAgentConnector: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}",
    pathParams: ["accountId", "connectorId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBusinessAgentConnectorTool: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/business-agent/connectors/{connectorId}/tools/{toolId}",
    pathParams: ["accountId", "connectorId", "toolId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBusinessAgentFaq: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/business-agent/faqs/{faqId}",
    pathParams: ["accountId", "faqId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBusinessAgentSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/business-agent/settings",
    pathParams: ["accountId"],
    queryParams: ["agentId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBusinessAgentSkill: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/business-agent/skills/{skillId}",
    pathParams: ["accountId", "skillId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBusinessAgentUiSkill: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/business-agent/ui-skills/{uiSkillId}",
    pathParams: ["accountId", "uiSkillId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateBusinessAgentWebsite: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/business-agent/websites/{websiteId}",
    pathParams: ["accountId", "websiteId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCalendarEvent: {
    method: 'PATCH',
    path: "/v1/calendar/events/{eventId}",
    pathParams: ["eventId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCampaignAdSchedule: {
    method: 'PUT',
    path: "/v1/ads/campaigns/{campaignId}/ad-schedule",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCampaignAssets: {
    method: 'PUT',
    path: "/v1/ads/campaigns/{campaignId}/assets",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCampaignConversionGoals: {
    method: 'PATCH',
    path: "/v1/ads/campaigns/{campaignId}/conversion-goals",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCampaignTargeting: {
    method: 'PUT',
    path: "/v1/ads/campaigns/{campaignId}/targeting",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateChargebeeSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/chargebee-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommentAutomation: {
    method: 'PATCH',
    path: "/v1/comment-automations/{automationId}",
    pathParams: ["automationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommentLinkTracking: {
    method: 'PATCH',
    path: "/v1/user/comment-link-tracking",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommerceCollection: {
    method: 'PATCH',
    path: "/v1/commerce/collections/{collectionId}",
    pathParams: ["collectionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommerceDiscount: {
    method: 'PATCH',
    path: "/v1/commerce/discounts/{discountId}",
    pathParams: ["discountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommerceMenu: {
    method: 'PUT',
    path: "/v1/commerce/menus/{menuId}",
    pathParams: ["menuId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommerceMetaobject: {
    method: 'PATCH',
    path: "/v1/commerce/metaobjects/{metaobjectId}",
    pathParams: ["metaobjectId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommerceOrder: {
    method: 'PATCH',
    path: "/v1/commerce/orders/{orderId}",
    pathParams: ["orderId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommercePage: {
    method: 'PATCH',
    path: "/v1/commerce/pages/{pageId}",
    pathParams: ["pageId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommerceProduct: {
    method: 'PATCH',
    path: "/v1/commerce/products/{productId}",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommerceProductPrices: {
    method: 'POST',
    path: "/v1/commerce/products/{productId}/price",
    pathParams: ["productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCommerceRedirect: {
    method: 'PATCH',
    path: "/v1/commerce/redirects/{redirectId}",
    pathParams: ["redirectId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateConnectCustomDomain: {
    method: 'PATCH',
    path: "/v1/connect/custom-domains/{domainId}",
    pathParams: ["domainId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateConnectWelcomeScreen: {
    method: 'PUT',
    path: "/v1/connect/welcome-screen",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateContact: {
    method: 'PATCH',
    path: "/v1/contacts/{contactId}",
    pathParams: ["contactId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateContentAsset: {
    method: 'PATCH',
    path: "/v1/assets/{assetId}",
    pathParams: ["assetId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateContentRetention: {
    method: 'PUT',
    path: "/v1/content-retention",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateConversionAction: {
    method: 'PATCH',
    path: "/v1/ads/conversions/actions/{actionId}",
    pathParams: ["actionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateConversionDestination: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/conversion-destinations/{destinationId}",
    pathParams: ["accountId", "destinationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCreatorCampaign: {
    method: 'PATCH',
    path: "/v1/creator-campaigns/{campaignId}",
    pathParams: ["campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCrmContact: {
    method: 'PATCH',
    path: "/v1/crm/{accountId}/contacts/{contactId}",
    pathParams: ["accountId", "contactId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCrmDeal: {
    method: 'PATCH',
    path: "/v1/crm/{accountId}/deals/{dealId}",
    pathParams: ["accountId", "dealId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCrmSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/crm-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCustomConversionGoal: {
    method: 'PATCH',
    path: "/v1/ads/conversions/custom-goals/{goalId}",
    pathParams: ["goalId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateCustomField: {
    method: 'PATCH',
    path: "/v1/custom-fields/{fieldId}",
    pathParams: ["fieldId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateDiscordScheduledEvent: {
    method: 'PATCH',
    path: "/v1/discord/guilds/{guildId}/events/{eventId}",
    pathParams: ["eventId", "guildId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateDiscordSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/discord-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateEmailDraft: {
    method: 'PATCH',
    path: "/v1/email/drafts/{draftId}",
    pathParams: ["draftId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateEmailMessage: {
    method: 'PATCH',
    path: "/v1/email/messages/{messageId}",
    pathParams: ["messageId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateEmailSignature: {
    method: 'PATCH',
    path: "/v1/email/signatures/{signatureId}",
    pathParams: ["signatureId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateEmailThread: {
    method: 'PATCH',
    path: "/v1/email/threads/{threadId}",
    pathParams: ["threadId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateFacebookPage: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/facebook-page",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateFacebookPageImages: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/facebook-page-images",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateFacebookPageInfo: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/facebook-page-info",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateFile: {
    method: 'PATCH',
    path: "/v1/files/{fileId}",
    pathParams: ["fileId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateForwardingRule: {
    method: 'PATCH',
    path: "/v1/events/forwarding-rules/{ruleId}",
    pathParams: ["ruleId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateGmbLocation: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/gmb-locations",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateGohighlevelSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/gohighlevel-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateGoogleAssetGroup: {
    method: 'PATCH',
    path: "/v1/ads/campaigns/{campaignId}/asset-groups/{assetGroupId}",
    pathParams: ["assetGroupId", "campaignId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateGoogleBusinessAttributes: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/gmb-attributes",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateGoogleBusinessFoodMenus: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/gmb-food-menus",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateGoogleBusinessLocationDetails: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/gmb-location-details",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateGoogleBusinessPlaceAction: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/gmb-place-actions",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateGoogleBusinessServices: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/gmb-services",
    pathParams: ["accountId"],
    queryParams: ["locationId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateHubSpotSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/hubspot-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateImessageGroup: {
    method: 'PATCH',
    path: "/v1/imessage/groups/{conversationId}",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  updateImessageSender: {
    method: 'PATCH',
    path: "/v1/imessage/senders/{senderId}",
    pathParams: ["senderId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateInboxConversation: {
    method: 'PUT',
    path: "/v1/inbox/conversations/{conversationId}",
    pathParams: ["conversationId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateInboxSettings: {
    method: 'PATCH',
    path: "/v1/inbox/settings",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateLead: {
    method: 'PATCH',
    path: "/v1/ads/leads/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateLinkedInOrganization: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/linkedin-organization",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateNotificationSettings: {
    method: 'PUT',
    path: "/v1/notifications/settings",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateOAuthApp: {
    method: 'PATCH',
    path: "/v1/connect/oauth-apps/{appId}",
    pathParams: ["appId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateOrgConnection: {
    method: 'PATCH',
    path: "/v1/org-connections/{orgConnectionId}",
    pathParams: ["orgConnectionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updatePaddleSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/paddle-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updatePaymentMethod: {
    method: 'PATCH',
    path: "/v1/billing/payment-methods/{paymentMethodId}",
    pathParams: ["paymentMethodId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  updatePinterestBoards: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/pinterest-boards",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updatePost: {
    method: 'PUT',
    path: "/v1/posts/{postId}",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updatePostMetadata: {
    method: 'POST',
    path: "/v1/posts/{postId}/update-metadata",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updatePostRecycling: {
    method: 'PATCH',
    path: "/v1/posts/{postId}/recycling",
    pathParams: ["postId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updatePostTemplate: {
    method: 'PATCH',
    path: "/v1/post-templates/{templateId}",
    pathParams: ["templateId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateProduct: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/products/{productId}",
    pathParams: ["accountId", "productId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateProfile: {
    method: 'PUT',
    path: "/v1/profiles/{profileId}",
    pathParams: ["profileId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateQueue: {
    method: 'PATCH',
    path: "/v1/queues/{id}",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateQueueSlot: {
    method: 'PUT',
    path: "/v1/queue/slots",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateRedditSubreddits: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/reddit-subreddits",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateRssFeed: {
    method: 'PATCH',
    path: "/v1/rss-feeds/{feedId}",
    pathParams: ["feedId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateSalesforceSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/salesforce-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateSequence: {
    method: 'PATCH',
    path: "/v1/sequences/{sequenceId}",
    pathParams: ["sequenceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateSlackSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/slack-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateStoreSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/store-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateStripeSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/stripe-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateTeamMemberRole: {
    method: 'PATCH',
    path: "/v1/team/members/{userId}",
    pathParams: ["userId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateTrackingLink: {
    method: 'PATCH',
    path: "/v1/tracking-links/{linkId}",
    pathParams: ["linkId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateTrackingSite: {
    method: 'PATCH',
    path: "/v1/tracking-sites/{siteId}",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateTrackingTag: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}",
    pathParams: ["accountId", "tagId"],
    queryParams: ["platform"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateTrackingTagEvent: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/tracking-tags/{tagId}/events/{eventId}",
    pathParams: ["accountId", "eventId", "tagId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateValueRuleSet: {
    method: 'PUT',
    path: "/v1/ads/value-rule-sets/{valueRuleSetId}",
    pathParams: ["valueRuleSetId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWebhookSettings: {
    method: 'PUT',
    path: "/v1/webhooks/settings",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
    apiKeyScope: 'full-profile-coverage',
  },
  updateWhatsAppBusinessProfile: {
    method: 'POST',
    path: "/v1/whatsapp/business-profile",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWhatsAppCalling: {
    method: 'PATCH',
    path: "/v1/phone-numbers/{id}/whatsapp/calling",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWhatsAppCallingLegacy: {
    method: 'PATCH',
    path: "/v1/whatsapp/phone-numbers/{id}/calling",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWhatsAppCommerceSettings: {
    method: 'PUT',
    path: "/v1/whatsapp/commerce-settings",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWhatsAppDisplayName: {
    method: 'POST',
    path: "/v1/whatsapp/business-profile/display-name",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWhatsAppFlow: {
    method: 'PATCH',
    path: "/v1/whatsapp/flows/{flowId}",
    pathParams: ["flowId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWhatsAppGroupChat: {
    method: 'POST',
    path: "/v1/whatsapp/wa-groups/{groupId}",
    pathParams: ["groupId"],
    queryParams: ["accountId"],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWhatsAppTemplate: {
    method: 'PATCH',
    path: "/v1/whatsapp/templates/{templateName}",
    pathParams: ["templateName"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWhatsAppTemplateById: {
    method: 'PATCH',
    path: "/v1/whatsapp/templates/id/{templateId}",
    pathParams: ["templateId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWhopSettings: {
    method: 'PATCH',
    path: "/v1/accounts/{accountId}/whop-settings",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWorkflow: {
    method: 'PATCH',
    path: "/v1/workflows/{workflowId}",
    pathParams: ["workflowId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateWorkspace: {
    method: 'PATCH',
    path: "/v1/workspaces/{workspaceId}",
    pathParams: ["workspaceId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  updateYoutubeDefaultPlaylist: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/youtube-playlists",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  uploadAdImage: {
    method: 'POST',
    path: "/v1/ads/images",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  uploadAdVideo: {
    method: 'POST',
    path: "/v1/ads/videos",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  uploadBusinessAgentFile: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/business-agent/files",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  uploadCampaignResults: {
    method: 'POST',
    path: "/v1/ads/campaign-results",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  uploadFile: {
    method: 'POST',
    path: "/v1/files",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  uploadMedia: {
    method: 'POST',
    path: "/v1/media/upload",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'unsupported',
  },
  uploadMediaDirect: {
    method: 'POST',
    path: "/v1/media/upload-direct",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'unsupported',
  },
  uploadPhoneNumberKycDocument: {
    method: 'POST',
    path: "/v1/phone-numbers/kyc/upload-document",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'unsupported',
  },
  uploadWhatsAppFlowJson: {
    method: 'PUT',
    path: "/v1/whatsapp/flows/{flowId}/json",
    pathParams: ["flowId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  uploadWhatsAppNumberKycDocument: {
    method: 'POST',
    path: "/v1/whatsapp/phone-numbers/kyc/upload-document",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'unsupported',
  },
  uploadWhatsAppProfilePhoto: {
    method: 'POST',
    path: "/v1/whatsapp/business-profile/photo",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  upsertCommerceMarketingActivity: {
    method: 'PUT',
    path: "/v1/commerce/marketing-activities",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  upsertGoogleBusinessReviewReplyLegacy: {
    method: 'PUT',
    path: "/v1/accounts/{accountId}/google-business-reviews/{reviewId}/reply",
    pathParams: ["accountId", "reviewId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validateAdAccountAd: {
    method: 'POST',
    path: "/v1/ad-accounts/{adAccountId}/ads/validations",
    pathParams: ["adAccountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validateAdAccountBoost: {
    method: 'POST',
    path: "/v1/ad-accounts/{adAccountId}/boosts/validations",
    pathParams: ["adAccountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validateAdAccountCampaign: {
    method: 'POST',
    path: "/v1/ad-accounts/{adAccountId}/campaigns/validations",
    pathParams: ["adAccountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validateAdAccountCreative: {
    method: 'POST',
    path: "/v1/ad-accounts/{adAccountId}/creatives/validations",
    pathParams: ["adAccountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validateAdAccountMessagingAd: {
    method: 'POST',
    path: "/v1/ad-accounts/{adAccountId}/messaging-ads/validations",
    pathParams: ["adAccountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validateMedia: {
    method: 'POST',
    path: "/v1/tools/validate/media",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validatePhoneNumberKycAddress: {
    method: 'POST',
    path: "/v1/phone-numbers/kyc/validate-address",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validatePost: {
    method: 'POST',
    path: "/v1/tools/validate/post",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validatePostJob: {
    method: 'POST',
    path: "/v1/post-jobs/validations",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validatePostLegacy: {
    method: 'POST',
    path: "/v1/validate/post",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validatePostLength: {
    method: 'POST',
    path: "/v1/tools/validate/post-length",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validateStoreOrderEdit: {
    method: 'POST',
    path: "/v1/stores/{accountId}/orders/{orderId}/edits/validations",
    pathParams: ["accountId", "orderId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validateStoreOrderRefund: {
    method: 'POST',
    path: "/v1/stores/{accountId}/orders/{orderId}/refunds/validations",
    pathParams: ["accountId", "orderId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  validateSubreddit: {
    method: 'GET',
    path: "/v1/tools/validate/subreddit",
    pathParams: [],
    queryParams: ["accountId", "name"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  validateWhatsAppNumberKycAddress: {
    method: 'POST',
    path: "/v1/whatsapp/phone-numbers/kyc/validate-address",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  verifyConnectCustomDomain: {
    method: 'POST',
    path: "/v1/connect/custom-domains/{domainId}/verify",
    pathParams: ["domainId"],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  verifyCredential: {
    method: 'GET',
    path: "/v1/auth/verify",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  verifyEmail: {
    method: 'POST',
    path: "/v1/auth/verify-email",
    pathParams: [],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  verifyGohighlevelFunnelTracking: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/gohighlevel-funnel-tracking/verify",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  verifyOrgConnection: {
    method: 'POST',
    path: "/v1/org-connections/{orgConnectionId}/verify",
    pathParams: ["orgConnectionId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  verifySsoDomain: {
    method: 'POST',
    path: "/v1/sso/verify",
    pathParams: [],
    queryParams: [],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
  verifyTrackingSiteHostname: {
    method: 'POST',
    path: "/v1/tracking-sites/{siteId}/hostname-check",
    pathParams: ["siteId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: false,
    bodyTransport: 'json',
  },
  verifyWhatsAppCallerId: {
    method: 'POST',
    path: "/v1/phone-numbers/{id}/whatsapp/caller-id-verification/verify",
    pathParams: ["id"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  verifyWhatsAppNumber: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/whatsapp/verify-code",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  voteRedditThing: {
    method: 'POST',
    path: "/v1/accounts/{accountId}/reddit-vote",
    pathParams: ["accountId"],
    queryParams: [],
    hasBody: true,
    bodyRequired: true,
    bodyTransport: 'json',
  },
  withdrawAdAccountUserInvitationApproval: {
    method: 'DELETE',
    path: "/v1/ads/accounts/user-invitations/pending-approvals",
    pathParams: [],
    queryParams: ["accountId", "adAccountId", "multiPartyAuthReviewId"],
    hasBody: false,
    bodyRequired: false,
    bodyTransport: 'none',
  },
} as const satisfies Record<string, OperationMeta>;

export type OperationId = keyof typeof OPERATIONS;

export type GetOperationId = {
  [Id in OperationId]: (typeof OPERATIONS)[Id]['method'] extends 'GET' ? Id : never;
}[OperationId];

export type PaginatedOperationId = {
  [Id in GetOperationId]: 'cursor' extends (typeof OPERATIONS)[Id]['queryParams'][number]
    ? (typeof OPERATIONS)[Id]['bodyTransport'] extends 'none'
      ? Id
      : never
    : never;
}[GetOperationId];

export interface OperationPaginatedItems {
  getAccountMetrics: components['schemas']["AccountMetricRowDto"];
  getAccountPosts: unknown;
  getAccountsHealth: components['schemas']["AccountHealthEntryDto"];
  getAdComments: unknown;
  getAdSetMetrics: components['schemas']["AdSetMetricsRowDto"];
  getAllAccountsHealth: components['schemas']["AccountHealthEntryDto"];
  getAnalyticsDelta: components['schemas']["AnalyticsDeltaRowDto"];
  getInboxConversationMessages: unknown;
  getInboxMetrics: components['schemas']["InboxMetricRowDto"];
  getInboxPostComments: unknown;
  getInsightMetrics: components['schemas']["InsightMetricRowDto"];
  getLinkedInPostReactions: unknown;
  getPostMetrics: components['schemas']["PostMetricRowDto"] | components['schemas']["PostMetricChangeDto"];
  getRedditSubreddits: unknown;
  getSurveyAnswers: components['schemas']["SurveyAnswerItemDto"];
  getSurveyAnswersByPath: components['schemas']["SurveyAnswerItemDto"];
  getWhatsAppTemplates: unknown;
  listAccountGroups: components['schemas']["AccountGroupDto"];
  listAccounts: components['schemas']["AccountDto"];
  listAdAccountRuleAlerts: unknown;
  listAdChanges: unknown;
  listAdRuleActivity: unknown;
  listAdRuleAlerts: unknown;
  listAdvertisingAccounts: unknown;
  listAdvertisingEntities: unknown;
  listAllowedRedirects: components['schemas']["AllowedRedirectDto"];
  listApiKeys: components['schemas']["ApiKeyDto"];
  listAuditLog: components['schemas']["AuditLogEntryDto"];
  listAutomationActions: unknown;
  listAutomationChecks: unknown;
  listAutomationRuns: unknown;
  listAutomations: unknown;
  listBalanceTopUps: unknown;
  listBillingInvoices: components['schemas']["BillingInvoiceDto"];
  listBlogArticles: unknown;
  listBlogDrafts: components['schemas']["BlogDraftDto"];
  listBlogs: unknown;
  listCalendarEventInstances: components['schemas']["CalendarEventDto"];
  listCalendarEvents: components['schemas']["CalendarEventDto"];
  listCampaignResults: unknown;
  listChangelog: unknown;
  listCommerceCollections: unknown;
  listCommerceCustomers: unknown;
  listCommerceDiscounts: unknown;
  listCommerceMetaobjects: unknown;
  listCommerceOrders: unknown;
  listCommercePages: unknown;
  listCommerceProducts: unknown;
  listCommerceRedirects: unknown;
  listConnectionInvites: components['schemas']["ConnectionInviteDto"];
  listContacts: components['schemas']["ContactDto"];
  listCreatorCampaignAdLaunches: unknown;
  listCreatorCampaignReferralCodes: components['schemas']["CreatorCampaignReferralCodeDto"];
  listCreatorCampaignSubmissionAds: unknown;
  listCrmDeals: unknown;
  listCrmOwners: unknown;
  listCustomFields: components['schemas']["CustomFieldDto"];
  listEmailDrafts: components['schemas']["EmailDraftDto"];
  listEmailMessages: components['schemas']["EmailMessageDto"];
  listEmailThreads: components['schemas']["EmailThreadDto"];
  listEvents: unknown;
  listFacebookAlbums: components['schemas']["FacebookAlbumDto"];
  listFacebookBlockedUsers: components['schemas']["FacebookBlockedUserDto"];
  listFacebookTaggedPosts: components['schemas']["FacebookTaggedPostDto"];
  listFacebookVisitorPosts: components['schemas']["FacebookVisitorPostDto"];
  listFiles: components['schemas']["FileItemDto"];
  listFormLeads: unknown;
  listGoogleBusinessPosts: unknown;
  listGoogleBusinessReviews: unknown;
  listGoogleBusinessSearchKeywords: unknown;
  listInboxComments: components['schemas']["InboxCommentedPostDto"];
  listInboxConversations: components['schemas']["InboxConversationDto"];
  listInboxMentions: components['schemas']["InboxMentionDto"];
  listInboxReviews: components['schemas']["InboxReviewDto"];
  listInstagramCollaborationInvites: components['schemas']["InstagramCollaborationInviteDto"];
  listInstagramTaggedMedia: components['schemas']["InstagramTaggedMediaDto"];
  listInvitations: components['schemas']["InvitationDto"];
  listJobs: components['schemas']["AsyncJobDto"];
  listLeadForms: unknown;
  listLeads: unknown;
  listLogs: components['schemas']["RequestLogDto"];
  listMetaAdsAuthorizations: unknown;
  listMetaAdsBindings: unknown;
  listOAuthApps: unknown;
  listOperations: components['schemas']["CatalogOperationDto"];
  listOrgConnectionUsers: components['schemas']["OrgUserDto"];
  listPendingConnectionResources: components['schemas']["ConnectResourceDto"];
  listPinterestBoardSections: components['schemas']["PinterestBoardSectionDto"];
  listPostLogs: components['schemas']["PostLogDto"];
  listPosts: components['schemas']["PostDetailDto"] | components['schemas']["ExternalPostListItemDto"];
  listProducts: unknown;
  listProfiles: components['schemas']["ProfileDto"];
  listQueues: components['schemas']["QueueDto"];
  listScheduledEmails: components['schemas']["ScheduledEmailDto"];
  listSlackMembers: unknown;
  listSmsCarrierOptOuts: components['schemas']["SmsCarrierOptOutDto"];
  listSmsMessages: components['schemas']["SmsMessageDto"];
  listSupportAnswers: unknown;
  listTeamJoinRequests: components['schemas']["TeamJoinRequestDto"];
  listTeamMembers: components['schemas']["TeamMemberDto"];
  listTeamWebhookDeliveries: components['schemas']["TeamWebhookDeliveryDto"];
  listThreadsAuthoredReplies: unknown;
  listThreadsPendingReplies: unknown;
  listThreadsPostConversation: unknown;
  listThreadsPostReplies: unknown;
  listTikTokPublicVideos: unknown;
  listTrackingLinks: unknown;
  listTrackingSites: unknown;
  listWebhookDeliveries: components['schemas']["WebhookDeliveryLogDto"];
  listWebhookEndpoints: components['schemas']["WebhookEndpointDto"];
  searchConversations: components['schemas']["ConversationSearchItemDto"];
  searchCrmContacts: unknown;
  searchInboxConversations: components['schemas']["InboxConversationSearchItemDto"];
  searchRedditSubreddits: unknown;
  searchTweets: unknown;
}
