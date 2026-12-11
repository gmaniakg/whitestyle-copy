# Graph Report - whitestyle-copy  (2026-12-11)

## Corpus Check
- 270 files · ~1,134,760 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 213 file(s) not represented in the graph (top: .woff2 102, .css 48, .woff 21)

## Summary
- 3430 nodes · 6517 edges · 233 communities (155 shown, 78 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 644 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d22efb70`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- lottie-player.js
- Sortable.min.js
- Drag
- a$1
- jquery.1.9.1.min.js
- ez_layout/js/index.js
- package.json
- consult/route.ts
- next
- react
- Layout
- jquery.dataTables.js
- splide-extension-video.min.js
- splide_core.js
- MarkdownRenderer.tsx
- common.js
- FadeIn
- socket.io.js
- mir-md5.js
- _asyncToGenerator
- auth-options.ts
- newUtil
- AwardsView.tsx
- EventInterface
- vimeo.player.js
- style_group/js/index.js
- ajax_request
- PolynomialBezier
- initiateExpression
- toyplay5.js
- compilerOptions
- Arrows
- dom-to-image.js
- LazyLoad
- .frame
- a
- N
- _unsupportedIterableToArray
- mirMessage
- _setPrototypeOf
- _classCallCheck
- md5.js
- EventBinder
- Controller
- F
- initCommunityApp
- _classCheckPrivateStaticAccess
- mir_collectContainerForm
- update_ez_module
- processClone
- imgcolr.min.js
- n
- svg.actor.js
- addPropertyDecorator
- mir_minialertbox
- build_processed.py
- verify-member/route.ts
- HwataMessengerDock.tsx
- evidenceQa.ts
- Slide$1
- _typeof
- _getDecoratorsApi
- PetRenderer
- PetRenderer
- engine/sprite.js
- _AsyncGenerator
- ai-pet/sprite.js
- toyplay.js
- LiteYTEmbed
- button_click_switch
- Backoff
- _typeof
- Emitter
- MessengerClient.tsx
- Keyboard
- seo.ts
- seedRandom
- buildHwataCorsHeaders
- triggerChange
- newInliner
- Pagination
- isEqual
- get_add_on_content_list
- common/js/index.js
- initDetailScroll
- mir_eventStop
- add_all_changed_topping
- on_update_form_request
- _getPrototypeOf
- readAll
- inlineAll
- HSVtoRGB
- toyplay4.js
- Slides
- mrw_loadJS
- mir_bStorage
- mir_is_valid_date_format
- create_page_btn
- modal_drag
- get_ez_struct_category
- ez_DragModal
- request_applicable_assets
- getAndEncode
- lite-vimeo.js
- jquery.scrollbar.min.js
- intersectsImpl
- s$3
- mir_close_modal_func
- build_selected_category_config_tmp
- input_number_format
- mir_activate_submenu_on_sitemap_func
- mir_input_num_format_type
- mir_print
- on_manage_asset
- parseqs
- __await
- AsyncFromSyncIterator
- createProxyFunction
- toys.js
- Scroll
- mir_callDynamicEx
- postcss.config.mjs
- add_flatpickr_close_btn
- add_remove_event
- build_category_config_tmp
- get_check_bar
- get_hide_module
- mir_ca_common_sub_menu_drop_down_toggle
- snez_active_removal_click_another_area
- _setPrototypeOf
- app/components/KonestArchiveSection.tsx
- HomeView.tsx
- callDynamicEx
- formatCostNumber
- initCustomScroll
- measureWithObserver
- mir_bStorageRemove
- mir_counter_num_rand
- mir_loadJS
- mir_login_oauth
- mir_stripslashes
- mirJS_isMobileDevice
- startCountdown
- video-config.ts
- buildInputObject
- deep_copy_html_el
- _extends
- AestheticSiloNav
- createNS
- initTabSlider
- accessories-star.js
- .drawCat
- toyplay2.js
- .drawCat
- accessories.js
- motions.js
- .px
- .px
- qa/[slug]/page.tsx
- accessories-7.js
- toyplay3.js
- completions/route.ts
- server.ts
- article/[id]/page.tsx
- suneung/page.tsx
- accessories-sets6.js
- accessories-workshop-b.js
- .frame
- server.ts
- game/page.tsx
- hwata-free-ai-protocol.mjs
- accessories-back6.js
- accessories-fx6.js
- friends.js
- pixelart.js
- Autoplay
- accessories-head6.js
- accessories-workshop-c.js
- RequestInterval
- ga4_whitestyle_ai_cta_tracker.js
- accessories-hand6.js
- accessories-workshop-a.js
- dependencies
- lead-notify/route.ts
- prisma.ts
- S
- LoungeClientView.tsx
- consult/page.tsx
- __asyncValues
- mountScrollWorld
- consultations/page.tsx
- notice/[id]/page.tsx
- warranty/page.tsx
- PriceDirectoryClient.tsx
- SearchModal.tsx
- glossary/page.tsx
- treatmentConditionData.ts
- react-markdown
- remark-gfm
- MembersAdminClient.tsx
- scripts
- src/components/Navbar.tsx
- recorrection/page.tsx
- clinic-facts/page.tsx
- rehype-raw
- react
- models/route.ts
- Clones

## God Nodes (most connected - your core abstractions)
1. `next` - 125 edges
2. `PetRenderer` - 72 edges
3. `PetRenderer` - 72 edges
4. `react` - 63 edges
5. `buildHwataCorsHeaders()` - 54 edges
6. `requireHwataMember()` - 41 edges
7. `loginRequiredResponse()` - 38 edges
8. `ClinicalSummarySection()` - 35 edges
9. `a$1` - 35 edges
10. `EventInterface()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `NoticeListPage()` --calls--> `getPostsByType()`  [EXTRACTED]
  src/app/board/notice/page.tsx → src/lib/api.ts
- `OrthodonticsRecorrectionPage()` --calls--> `ClinicalSummarySection()`  [EXTRACTED]
  src/app/treatments/orthodontics/recorrection/page.tsx → src/components/ClinicalSummarySection.tsx
- `Za()` --indirect_call--> `g()`  [INFERRED]
  public/legacy_assets/js/_mir/jquery.dataTables.js → public/legacy_assets/js/_mir/mir-md5.js
- `U()` --indirect_call--> `it()`  [INFERRED]
  public/legacy_assets/dev/plugin/Sortable.min.js → public/legacy_assets/dev/plugin/splide-extension-video.min.js
- `z()` --indirect_call--> `it()`  [INFERRED]
  public/legacy_assets/dev/plugin/Sortable.min.js → public/legacy_assets/dev/plugin/splide-extension-video.min.js

## Import Cycles
- None detected.

## Communities (233 total, 78 thin omitted)

### Community 0 - "lottie-player.js"
Cohesion: 0.01
Nodes (42): addDecorator(), _awaitAsyncGenerator(), _AwaitValue(), CanvasRenderer(), CanvasRendererBase(), _checkPrivateRedeclaration(), checkReady(), _classPrivateFieldInitSpec() (+34 more)

### Community 2 - "Sortable.min.js"
Cohesion: 0.11
Nodes (29): a(), b(), Bt(), C(), D(), e(), f(), Ft() (+21 more)

### Community 4 - "Drag"
Cohesion: 0.16
Nodes (28): Drag(), computeDestination(), computeVelocity(), constrain(), coordOf(), diffCoord(), diffTime(), disable() (+20 more)

### Community 6 - "jquery.1.9.1.min.js"
Cohesion: 0.06
Nodes (33): an(), bt(), dt(), er(), F(), Fn(), ft(), gn() (+25 more)

### Community 7 - "ez_layout/js/index.js"
Cohesion: 0.04
Nodes (7): add_selected_struct_categories_item(), asset_move_icon_build(), create_selected_struct_categories_item(), ez_config_wrap, ez_config_wrap_close(), on_close_sidebar(), on_move_asset()

### Community 8 - "package.json"
Cohesion: 0.11
Nodes (26): devDependencies, eslint@^9, eslint-config-next@16.2.9, prisma@^5.22.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/bcryptjs@^2.4.6, @types/node@^20 (+18 more)

### Community 9 - "consult/route.ts"
Cohesion: 0.06
Nodes (44): nextConfig, fs, dynamic, maxDuration, dynamic, encryptLeadPayload(), GET(), isTrue() (+36 more)

### Community 10 - "next"
Cohesion: 0.02
Nodes (36): next, metadata, metadata, metadata, metadata, metadata, metadata, dynamic (+28 more)

### Community 11 - "react"
Cohesion: 0.08
Nodes (27): react, Page(), AestheticTreatmentPage(), Page(), Page(), Page(), Page(), Page() (+19 more)

### Community 12 - "Layout"
Cohesion: 0.21
Nodes (23): onAnimationFrame(), display(), Layout(), cssHeight(), cssPadding(), cssSlideHeight(), cssSlideSize(), cssSlideWidth() (+15 more)

### Community 13 - "jquery.dataTables.js"
Cohesion: 0.11
Nodes (28): Ab(), ac(), $b(), bc(), E(), Eb(), fc(), Ga() (+20 more)

### Community 14 - "splide-extension-video.min.js"
Cohesion: 0.14
Nodes (34): a(), c(), i(), n(), d(), e(), et(), f() (+26 more)

### Community 15 - "splide_core.js"
Cohesion: 0.12
Nodes (28): assert(), assign(), child(), children(), closest(), _createClass(), _defineProperties(), Direction() (+20 more)

### Community 16 - "MarkdownRenderer.tsx"
Cohesion: 0.22
Nodes (11): InstagramModal(), InstagramModalProps, mockPosts, Post, addClassToOpeningTag(), MarkdownRenderer(), MarkdownRendererProps, normalizeLegacyBoardHtml() (+3 more)

### Community 17 - "common.js"
Cohesion: 0.08
Nodes (31): check_field(), clear_field(), delete_cookie(), error_field(), font_resize(), get_cookie(), popup_formmail(), popup_window() (+23 more)

### Community 18 - "FadeIn"
Cohesion: 0.20
Nodes (20): framer-motion, doctors, DoctorsPage(), LocationPage(), AboutPage(), metadata, allImages, TourPage() (+12 more)

### Community 19 - "socket.io.js"
Cohesion: 0.11
Nodes (9): _arrayLikeToArray(), _createClass(), _createForOfIteratorHelper(), _defineProperties(), encode(), freezeTransport(), onupgrade(), _unsupportedIterableToArray() (+1 more)

### Community 20 - "mir-md5.js"
Cohesion: 0.22
Nodes (21): k(), Cb(), Db(), Fb(), Kb(), Pb(), Wb(), a() (+13 more)

### Community 21 - "_asyncToGenerator"
Cohesion: 0.11
Nodes (22): _asyncToGenerator(), _attachEventListeners(), destroy(), disconnectedCallback(), firstUpdated(), freeze(), fromURL(), _handleSeekChange() (+14 more)

### Community 22 - "auth-options.ts"
Cohesion: 0.15
Nodes (11): next-auth, authOptions, ERROR_MESSAGES, LoginPage(), sanitizeCallbackUrl(), RegisterPage(), sanitizeCallbackUrl(), config (+3 more)

### Community 23 - "newUtil"
Cohesion: 0.13
Nodes (12): newUtil(), canvasToBlob(), escape(), height(), mimes(), mimeType(), parseExtension(), px() (+4 more)

### Community 24 - "AwardsView.tsx"
Cohesion: 0.25
Nodes (13): ArticleNavbar(), Footer(), labels, Lang, Navbar(), navHrefs, withLang(), Lang (+5 more)

### Community 25 - "EventInterface"
Cohesion: 0.14
Nodes (24): apply(), Cover(), cover(), mount(), toggle(), EventInterface(), on(), Fade() (+16 more)

### Community 26 - "vimeo.player.js"
Cohesion: 0.26
Nodes (19): b(), c(), d(), e(), f(), g(), h(), i() (+11 more)

### Community 27 - "style_group/js/index.js"
Cohesion: 0.19
Nodes (15): change_module_ui_style(), confirm_sg(), get_color_sg_edit_modal(), get_color_sg_list(), get_sg_edit_modal(), get_sg_list(), get_sg_sidebar(), get_space_list() (+7 more)

### Community 28 - "ajax_request"
Cohesion: 0.15
Nodes (19): ajax_request(), build_snez_result_item(), create_short_url(), crm_loading_toggle(), display_snez_result(), error_message(), init_new_page(), input_min_max_limit_check() (+11 more)

### Community 29 - "PolynomialBezier"
Cohesion: 0.12
Nodes (19): crossProduct(), floatEqual(), floatZero(), getIntersection(), joinLines(), lerp(), lerpPoint(), linearOffset() (+11 more)

### Community 30 - "initiateExpression"
Cohesion: 0.13
Nodes (7): initiateExpression(), applyEase(), ease(), easeIn(), easeOut(), executeExpression(), seedRandom()

### Community 31 - "toyplay5.js"
Cohesion: 0.12
Nodes (44): act(), best(), bop(), boxAt(), boxH(), butterfly(), caught(), cheer() (+36 more)

### Community 32 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 33 - "Arrows"
Cohesion: 0.19
Nodes (19): append(), Arrows(), createArrow(), createArrows(), destroy(), go(), init(), listen() (+11 more)

### Community 34 - "dom-to-image.js"
Cohesion: 0.20
Nodes (13): cloneNode(), cloneChildren(), cloneChildrenInOrder(), copyOptions(), draw(), embedFonts(), inlineImages(), makeSvgDataUri() (+5 more)

### Community 35 - "LazyLoad"
Cohesion: 0.42
Nodes (10): empty(), getAttribute(), LazyLoad(), check(), init(), load(), loadNext(), mount() (+2 more)

### Community 37 - "a"
Cohesion: 0.07
Nodes (46): a(), c(), e(), i(), r(), t(), _applyDecoratedDescriptor(), _asyncGeneratorDelegate() (+38 more)

### Community 38 - "N"
Cohesion: 0.14
Nodes (3): E, N, V

### Community 39 - "_unsupportedIterableToArray"
Cohesion: 0.17
Nodes (16): _arrayLikeToArray(), _arrayWithHoles(), _arrayWithoutHoles(), _createForOfIteratorHelper(), _createForOfIteratorHelperLoose(), _iterableToArray(), _iterableToArrayLimit(), _iterableToArrayLimitLoose() (+8 more)

### Community 40 - "mirMessage"
Cohesion: 0.28
Nodes (5): mir_alert_close(), mir_toast_close(), mir_toast_wrap_check(), mirMessage, wait()

### Community 41 - "_setPrototypeOf"
Cohesion: 0.09
Nodes (23): _assertThisInitialized(), _construct(), _createSuper(), _defineProperty(), e$5(), _get(), _getPrototypeOf(), _inherits() (+15 more)

### Community 42 - "_classCallCheck"
Cohesion: 0.19
Nodes (14): _assertThisInitialized(), BinaryReconstructor(), _classCallCheck(), Decoder(), Encoder(), _extends(), installTimerFunctions(), Polling() (+6 more)

### Community 43 - "md5.js"
Cohesion: 0.29
Nodes (13): RFC-1321, wa(), b(), add(), cmn(), ff(), gg(), hh() (+5 more)

### Community 44 - "EventBinder"
Cohesion: 0.24
Nodes (12): EventBinder(), bind(), forEachEvent(), unbind(), Media(), destroy(), reduce(), register() (+4 more)

### Community 45 - "Controller"
Cohesion: 0.12
Nodes (37): between(), clamp(), Controller(), computeDestIndex(), computeMovableDestIndex(), getAdjacent(), getEnd(), go() (+29 more)

### Community 46 - "F"
Cohesion: 0.16
Nodes (25): $a(), Aa(), Ba(), ca(), da(), F(), Gb(), Ha() (+17 more)

### Community 47 - "initCommunityApp"
Cohesion: 0.12
Nodes (38): addJoinedRoom(), assetUrl(), buildAvatarInnerHtml(), createAvatarEl(), escapeHtml(), getDelayFromSeed(), getJoinedRooms(), getLabel() (+30 more)

### Community 48 - "_classCheckPrivateStaticAccess"
Cohesion: 0.21
Nodes (13): _classApplyDescriptorDestructureSet(), _classApplyDescriptorGet(), _classApplyDescriptorSet(), _classCheckPrivateStaticAccess(), _classCheckPrivateStaticFieldDescriptor(), _classExtractFieldDescriptor(), _classPrivateFieldDestructureSet(), _classPrivateFieldGet() (+5 more)

### Community 49 - "mir_collectContainerForm"
Cohesion: 0.24
Nodes (9): mir_collectContainerForm(), appendToFormData(), appendValue(), collectFileField(), isNumericKey(), makeFileMeta(), parseInputName(), setByKeys() (+1 more)

### Community 50 - "update_ez_module"
Cohesion: 0.18
Nodes (12): activate_module_adm(), add_ez_module(), ez_add_struct(), get_adm_ez_module(), get_applied_assets(), load_mobile_version(), move_mir_adm_panel_wrap(), on_apply_all_ez_assets() (+4 more)

### Community 51 - "processClone"
Cohesion: 0.17
Nodes (7): processClone(), clonePseudoElements(), clonePseudoElement(), formatPseudoElementStyle(), formatCssProperties(), cloneStyle(), copyStyle()

### Community 52 - "imgcolr.min.js"
Cohesion: 0.30
Nodes (9): CMap(), getColorIndex(), getHisto(), medianCutApply(), PQueue(), quantize(), iter(), VBox() (+1 more)

### Community 53 - "n"
Cohesion: 0.47
Nodes (10): a(), e(), i(), a(), i(), n(), o(), r() (+2 more)

### Community 54 - "svg.actor.js"
Cohesion: 0.11
Nodes (32): a(), At(), b(), ct(), d(), e(), et(), f() (+24 more)

### Community 55 - "addPropertyDecorator"
Cohesion: 0.08
Nodes (16): addPropertyDecorator(), bezFunction(), createSizedArray(), CVCompElement(), CVMaskElement(), DashProperty(), extendPrototype(), HCompElement() (+8 more)

### Community 56 - "mir_minialertbox"
Cohesion: 0.17
Nodes (12): afterCopyCallback(), checkPasswordMatch(), copyTextAndRun(), handleInput(), mir_minialertbox(), mir_Nickname_Check(), mir_Password_Check(), mirFormChecker() (+4 more)

### Community 57 - "build_processed.py"
Cohesion: 0.12
Nodes (10): _clean_homepage_jsonld(), _ensure_img_alt(), map_url_to_nextjs(), replace_js_location_href(), replace_js_window_open(), replace_tag_href(), replace_tag_src(), strip_static_splide_clones() (+2 more)

### Community 58 - "verify-member/route.ts"
Cohesion: 0.47
Nodes (5): makeHeartbeatLease(), makeHmacToken(), OPTIONS(), POST(), TREATMENT_LABELS

### Community 59 - "HwataMessengerDock.tsx"
Cohesion: 0.13
Nodes (16): @vercel/blob@^2.9.0, @vercel/blob, SocialIcon(), SocialIconStrip(), clinicJsonLd, metadata, RootLayout(), AiChatMsg (+8 more)

### Community 60 - "evidenceQa.ts"
Cohesion: 0.06
Nodes (32): CATEGORIES, metadata, CIT_ALIGNER_RESORPTION_2019, CIT_ALIGNERS_VS_FIXED, CIT_ALQUTAIBI_2025, CIT_BERGLUNDH_2018, CIT_BRUXISM_ALIGNER, CIT_CORONECTOMY_REVIEW (+24 more)

### Community 61 - "Slide$1"
Cohesion: 0.23
Nodes (19): focus(), forEach(), format(), hasClass(), removeAttribute(), setAttribute(), Slide$1(), destroy() (+11 more)

### Community 62 - "_typeof"
Cohesion: 0.36
Nodes (10): $bm_isInstanceOfArray(), $bm_neg(), div(), isNumerable(), length(), mul(), normalize(), sub() (+2 more)

### Community 63 - "_getDecoratorsApi"
Cohesion: 0.22
Nodes (9): _coalesceClassElements(), _coalesceGetterSetter(), _createElementDescriptor(), _getDecoratorsApi(), _hasDecorators(), _isDataDescriptor(), _optionalCallableProperty(), _toPrimitive() (+1 more)

### Community 66 - "engine/sprite.js"
Cohesion: 0.06
Nodes (3): char(), drawText(), text()

### Community 67 - "_AsyncGenerator"
Cohesion: 0.36
Nodes (9): _AsyncGenerator(), h(), i(), l(), n(), o(), p(), s() (+1 more)

### Community 68 - "ai-pet/sprite.js"
Cohesion: 0.06
Nodes (3): char(), drawText(), text()

### Community 69 - "toyplay.js"
Cohesion: 0.12
Nodes (24): arm(), blast(), blob(), boom(), burst(), chase(), click(), draw() (+16 more)

### Community 71 - "button_click_switch"
Cohesion: 0.25
Nodes (8): button_click_switch(), ez_config_wrap_open(), get_save_ez_struct_modal(), on_copyprint_request(), on_edit_asset(), request_copy_item(), request_item_delete(), request_paste_item_list()

### Community 73 - "_typeof"
Cohesion: 0.32
Nodes (8): deconstructPacket(), hasBinary(), isBinary(), lookup(), Manager(), reconstructPacket(), _typeof(), url()

### Community 74 - "Emitter"
Cohesion: 0.29
Nodes (4): Emitter(), mixin(), on(), destroy()

### Community 75 - "MessengerClient.tsx"
Cohesion: 0.08
Nodes (32): AttachmentInfo, AvatarBadge(), AvatarConfig, BG_LIST, COSTUME_LIST, EAR_LIST, formatBytes(), FriendInfo (+24 more)

### Community 76 - "Keyboard"
Cohesion: 0.39
Nodes (7): Keyboard(), destroy(), init(), mount(), onKeydown(), onMove(), normalizeKey()

### Community 77 - "seo.ts"
Cohesion: 0.10
Nodes (16): metadata, metadata, ALL_PAGES, COPY, HREFLANG, Lang, OG_LOCALE, PageKey (+8 more)

### Community 78 - "seedRandom"
Cohesion: 0.29
Nodes (6): initialize$2(), seedRandom(), c(), f(), p(), _typeof$1()

### Community 79 - "buildHwataCorsHeaders"
Cohesion: 0.08
Nodes (64): dynamic, GET(), OPTIONS(), buildHwataCorsHeaders(), HwataMemberUser, loginRequiredResponse(), MEMBER_SELECT, requireHwataMember() (+56 more)

### Community 80 - "triggerChange"
Cohesion: 0.29
Nodes (7): mir_common_select_option_select(), mir_range_input_active(), on_mir_new_select_item(), snez_select_all_option_click(), snez_select_option_click(), triggerChange(), triggerInput()

### Community 81 - "newInliner"
Cohesion: 0.43
Nodes (6): newInliner(), inline(), inlineAll(), nothingToInline(), readUrls(), shouldProcess()

### Community 82 - "Pagination"
Cohesion: 0.42
Nodes (10): Pagination(), createPagination(), destroy(), getAt(), getDirection(), mount(), onClick(), onKeydown() (+2 more)

### Community 84 - "get_add_on_content_list"
Cohesion: 0.33
Nodes (6): add_on_content_stn_filter(), build_add_on_search_config(), build_selected_struct_category_config(), build_selected_struct_category_config_tmp(), get_add_on_content_list(), get_add_on_modal()

### Community 86 - "initDetailScroll"
Cohesion: 0.60
Nodes (6): initDetailScroll(), applyThumb(), onThumbDown(), onThumbMove(), onThumbUp(), updateThumb()

### Community 87 - "mir_eventStop"
Cohesion: 0.33
Nodes (5): mir_eventStop(), mir_eventStop_safe(), mir_input_tg_toggle(), mrw_confirm_alert(), stop_confirm_event()

### Community 88 - "add_all_changed_topping"
Cohesion: 0.40
Nodes (5): add_all_changed_topping(), check_topping_data(), ez_hexToRGB(), make_topping_table(), on_add_topping()

### Community 89 - "on_update_form_request"
Cohesion: 0.60
Nodes (5): on_update_asset(), on_update_form_request(), remove_asset_update_form(), save_ez_asset(), serialize_asset_form_data()

### Community 90 - "_getPrototypeOf"
Cohesion: 0.40
Nodes (5): _createSuper(), _get(), _getPrototypeOf(), _isNativeReflectConstruct(), _superPropBase()

### Community 92 - "readAll"
Cohesion: 0.50
Nodes (3): newFontFaces(), readAll(), resolveAll()

### Community 93 - "inlineAll"
Cohesion: 0.50
Nodes (3): newImages(), inlineAll(), newImage()

### Community 94 - "HSVtoRGB"
Cohesion: 0.60
Nodes (5): addBrightnessToRGB(), addHueToRGB(), addSaturationToRGB(), HSVtoRGB(), RGBtoHSV()

### Community 95 - "toyplay4.js"
Cohesion: 0.14
Nodes (27): art(), best(), boost(), bounce(), btnText(), clearUi(), down(), draw() (+19 more)

### Community 96 - "Slides"
Cohesion: 0.18
Nodes (14): before(), emit(), Slides(), add(), destroy(), forEach$1(), get(), getIn() (+6 more)

### Community 97 - "mrw_loadJS"
Cohesion: 0.40
Nodes (4): callWebhook(), generateUniqueKey(), mrw_loadJS(), mrw_loadJS_sequential()

### Community 99 - "mir_is_valid_date_format"
Cohesion: 0.40
Nodes (5): mir_escape_regex(), mir_is_valid_date_format(), mir_validate_container(), mir_validate_field(), mir_validate_field_type()

### Community 100 - "create_page_btn"
Cohesion: 0.50
Nodes (4): build_pages(), create_page_btn(), mir_num_build_pages(), mir_small_build_pages()

### Community 101 - "modal_drag"
Cohesion: 1.00
Nodes (4): modal_drag(), _mouseDown(), _mouseMove(), _mouseUp()

### Community 102 - "get_ez_struct_category"
Cohesion: 0.67
Nodes (4): confirm_ez_struct_category(), create_selected_struct_category_item(), display_add_struct_category_modal(), get_ez_struct_category()

### Community 103 - "ez_DragModal"
Cohesion: 1.00
Nodes (4): ez_DragModal(), _mouseDown(), _mouseMove(), _mouseUp()

### Community 104 - "request_applicable_assets"
Cohesion: 0.50
Nodes (4): on_edit_pagination_asset(), on_search_assets(), request_applicable_assets(), request_edit_asset()

### Community 105 - "getAndEncode"
Cohesion: 0.83
Nodes (4): getAndEncode(), done(), fail(), timeout()

### Community 108 - "intersectsImpl"
Cohesion: 0.50
Nodes (4): boxIntersect(), intersectData(), intersectsImpl(), splitData()

### Community 110 - "mir_close_modal_func"
Cohesion: 0.67
Nodes (3): async_mir_close_modal(), mir_close_modal(), mir_close_modal_func()

### Community 111 - "build_selected_category_config_tmp"
Cohesion: 0.67
Nodes (3): build_selected_category_config(), build_selected_category_config_tmp(), make_search_config()

### Community 112 - "input_number_format"
Cohesion: 0.67
Nodes (3): chgFloatFormat(), chgMinusFormat(), input_number_format()

### Community 114 - "mir_input_num_format_type"
Cohesion: 0.67
Nodes (3): mir_format_phn(), mir_format_rrn(), mir_input_num_format_type()

### Community 116 - "on_manage_asset"
Cohesion: 0.67
Nodes (3): on_manage_asset(), on_remove_asset(), on_restore_asset()

### Community 118 - "__await"
Cohesion: 0.67
Nodes (3): __asyncDelegator(), i(), __await()

### Community 121 - "toys.js"
Cohesion: 0.13
Nodes (23): back(), bubbles(), circlePts(), disc(), discSpans(), dotAt(), drawPlaced(), front() (+15 more)

### Community 122 - "Scroll"
Cohesion: 0.44
Nodes (9): approximatelyEqual(), Scroll(), cancel(), clear(), easing(), mount(), onEnd(), scroll() (+1 more)

### Community 123 - "mir_callDynamicEx"
Cohesion: 0.67
Nodes (3): async_mir_callDynamicEx(), mir_assist_callDynamicEx(), mir_callDynamicEx()

### Community 138 - "HomeView.tsx"
Cohesion: 0.15
Nodes (10): ContactSection(), FaqJsonLd(), metadata, awards, HERO_ENTITY, Home(), Lang, pressItems (+2 more)

### Community 165 - "AestheticSiloNav"
Cohesion: 0.12
Nodes (18): AestheticComparePage(), COMPARE_ROWS, FAQS, metadata, AestheticRetreatmentPage(), CAUSES, FAQS, metadata (+10 more)

### Community 166 - "createNS"
Cohesion: 0.17
Nodes (12): createNS(), HShapeElement(), ShapeGroupData(), SVGDropShadowEffect(), SVGFillFilter(), SVGGaussianBlurEffect(), SVGMatte3Effect(), SVGProLevelsFilter() (+4 more)

### Community 174 - "accessories-star.js"
Cohesion: 0.23
Nodes (16): area(), back(), bigStar(), cape(), flame(), front(), glint(), glow() (+8 more)

### Community 175 - ".drawCat"
Cohesion: 0.22
Nodes (4): anchorsOf(), holoColor(), metaOf(), runsOf()

### Community 176 - "toyplay2.js"
Cohesion: 0.20
Nodes (12): bodyX(), click(), crumble(), draw(), endPerch(), hopOff(), perchLift(), pick() (+4 more)

### Community 177 - ".drawCat"
Cohesion: 0.24
Nodes (4): anchorsOf(), holoColor(), metaOf(), runsOf()

### Community 178 - "accessories.js"
Cohesion: 0.23
Nodes (11): auraRing(), back(), bolt(), brimHat(), front(), heldPaw(), outlined(), outlinedPts() (+3 more)

### Community 179 - "motions.js"
Cohesion: 0.17
Nodes (5): back(), holyLift(), loopPath(), pose(), step()

### Community 182 - "qa/[slug]/page.tsx"
Cohesion: 0.13
Nodes (16): generateMetadata(), QaDetailPage(), SITE_LAST_MODIFIED, metadata, generateMetadata(), VideoDetailPage(), DOCTOR_DIRECTORY, EVIDENCE_QA_LIST (+8 more)

### Community 183 - "accessories-7.js"
Cohesion: 0.38
Nodes (11): back(), bulge(), cape(), crispRing(), faded(), flame(), front(), jag() (+3 more)

### Community 184 - "toyplay3.js"
Cohesion: 0.23
Nodes (5): click(), fire(), rideLift(), step(), trip()

### Community 185 - "completions/route.ts"
Cohesion: 0.23
Nodes (9): AEO_SYSTEM_CONTEXT, ChatMsg, CORS_HEADERS, POST(), trialQuotaStore, tryGeminiFree(), tryGroqFree(), tryOpenRouterFree() (+1 more)

### Community 186 - "server.ts"
Cohesion: 0.16
Nodes (18): buildSmartClinicalReply(), buildSystemInstruction(), checkRateLimit(), consumeGlobalDaily(), consumeWindow(), CORS_HEADERS, dailyIpStore, GET() (+10 more)

### Community 187 - "article/[id]/page.tsx"
Cohesion: 0.25
Nodes (11): ArticlePage(), generateMetadata(), ShareButtons(), ShareIcon(), Article, articleDescription(), articleJsonLd(), CLINIC_ID (+3 more)

### Community 188 - "suneung/page.tsx"
Cohesion: 0.20
Nodes (8): DOCTORS, ELIGIBLE_ROWS, FAQ_ITEMS, metadata, SuneungEventPage(), REFERRAL_CHANNELS, SuneungConsultForm(), TREATMENTS

### Community 189 - "accessories-sets6.js"
Cohesion: 0.46
Nodes (7): back(), bigHood(), front(), roundHood(), tiredEyes(), xbulbs(), xtree()

### Community 190 - "accessories-workshop-b.js"
Cohesion: 0.43
Nodes (7): back(), bigHood(), capeArea(), ddakji(), front(), marble(), tieBow()

### Community 191 - ".frame"
Cohesion: 0.18
Nodes (4): earStage(), tint(), tint(), G()

### Community 192 - "server.ts"
Cohesion: 0.09
Nodes (32): AvatarConfig, DEFAULT_ROOMS_SEED, ensureSeeded(), formatMessage(), GET(), OPTIONS(), POST(), sanitizeAvatar() (+24 more)

### Community 193 - "game/page.tsx"
Cohesion: 0.25
Nodes (6): Bullet, Enemy, ENEMY_TYPES, FloatingText, Particle, Player

### Community 194 - "hwata-free-ai-protocol.mjs"
Cohesion: 0.29
Nodes (4): args, keyIdx, PORT, server

### Community 195 - "accessories-back6.js"
Cohesion: 0.52
Nodes (6): back(), front(), line(), recolorTail(), tailRows(), tube()

### Community 196 - "accessories-fx6.js"
Cohesion: 0.52
Nodes (6): back(), dizzy(), faded(), fly(), front(), ghost()

### Community 197 - "friends.js"
Cohesion: 0.80
Nodes (4): build(), draw(), full(), hit()

### Community 199 - "Autoplay"
Cohesion: 0.64
Nodes (8): Autoplay(), autoToggle(), listen(), mount(), onMove(), pause(), play(), update()

### Community 200 - "accessories-head6.js"
Cohesion: 0.83
Nodes (3): feather(), front(), straw()

### Community 202 - "RequestInterval"
Cohesion: 0.29
Nodes (7): raf(), RequestInterval(), cancel(), pause(), start(), update(), Throttle()

### Community 203 - "ga4_whitestyle_ai_cta_tracker.js"
Cohesion: 0.43
Nodes (4): detectAiSource(), getSiteLocale(), recordAiSessionIfMatched(), sendGtagEvent()

### Community 206 - "dependencies"
Cohesion: 0.11
Nodes (19): dependencies, @auth/prisma-adapter@^2.11.2, framer-motion@^12.40.0, next@16.2.9, next-auth@^4.24.14, @next-auth/prisma-adapter@^1.0.7, nodemailer@^7.0.13, @prisma/client@^5.22.0 (+11 more)

### Community 207 - "lead-notify/route.ts"
Cohesion: 0.29
Nodes (5): buildLeadHtml(), CORS_HEADERS, DEFAULT_RECIPIENTS, LeadPayload, POST()

### Community 208 - "prisma.ts"
Cohesion: 0.06
Nodes (66): bcryptjs@^3.0.3, bcryptjs, dynamic, GET(), PATCH(), POST(), SECURE_HEADERS, upsertCampaign() (+58 more)

### Community 209 - "S"
Cohesion: 0.09
Nodes (6): H, I, k(), M, S, x()

### Community 210 - "LoungeClientView.tsx"
Cohesion: 0.15
Nodes (15): BG_COLOR_MAP, HwataLoungeMode, LoungeClientView(), MODE_OPTIONS, resolveAvatarFile(), sanitizeMode(), SerializedLoungeMessage, SerializedLoungeRoom (+7 more)

### Community 211 - "consult/page.tsx"
Cohesion: 0.38
Nodes (6): CONSULT_REFERRAL_CHANNELS, CONSULT_TREATMENTS, ConsultPage(), FAQItem(), faqs, QuickIntakeConsultForm()

### Community 212 - "__asyncValues"
Cohesion: 0.67
Nodes (3): __asyncValues(), i(), __values()

### Community 214 - "mountScrollWorld"
Cohesion: 0.19
Nodes (11): injectCSS(), mountScrollWorld(), ctaBtns(), esc(), layout(), loadClip(), onFirstGesture(), onResize() (+3 more)

### Community 215 - "consultations/page.tsx"
Cohesion: 0.40
Nodes (5): AdminConsultationsPage(), Consultation, isAiReferred(), SOURCE_LABELS, STATUS_OPTIONS

### Community 216 - "notice/[id]/page.tsx"
Cohesion: 0.13
Nodes (21): buildDescription(), dynamic, extractFirstImageUrl(), generateMetadata(), NoticeDetailPage(), resolveDate(), resolveDateModified(), stripToPlainText() (+13 more)

### Community 217 - "warranty/page.tsx"
Cohesion: 0.33
Nodes (4): LAB_WORKFLOW, metadata, WARRANTY_FAQS, WARRANTY_PILLARS

### Community 218 - "PriceDirectoryClient.tsx"
Cohesion: 0.16
Nodes (12): lucide-react@^1.27.0, lucide-react, metadata, NON_COVERED_CRITERIA, PRICE_FAQS, PricePage(), CATEGORIES, FeeCategory (+4 more)

### Community 219 - "SearchModal.tsx"
Cohesion: 0.31
Nodes (7): FloatingCTA(), pillStyle, CORE_CLINIC_PAGES, SearchModal(), awardCategories, career, pressItems

### Community 220 - "glossary/page.tsx"
Cohesion: 0.38
Nodes (4): CATEGORIES, metadata, DENTAL_GLOSSARY_TERMS, DentalGlossaryTerm

### Community 221 - "treatmentConditionData.ts"
Cohesion: 0.12
Nodes (15): AESTHETIC, GENERAL, getConditionProfile(), HOURS_ROW, IMPLANT, JAPANESE_ROW, NAVER_PLACE_ID, NAVER_PLACE_REVIEW_URL (+7 more)

### Community 224 - "MembersAdminClient.tsx"
Cohesion: 0.18
Nodes (10): CampaignItem, EmailLogItem, MemberItem, MembersAdminClient(), SystemStatus, TREATMENT_OPTIONS, VerificationCodeItem, AdminMembersPage() (+2 more)

### Community 226 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, postinstall, start

### Community 227 - "src/components/Navbar.tsx"
Cohesion: 0.60
Nodes (4): JapaneseFlag(), KoreanFlag(), MENUS, Navbar()

### Community 228 - "recorrection/page.tsx"
Cohesion: 0.50
Nodes (3): metadata, OrthodonticsRecorrectionPage(), REORTHO_PATTERNS

### Community 232 - "clinic-facts/page.tsx"
Cohesion: 0.29
Nodes (5): BASIC_FACTS, DOCTORS, FACILITY_AND_SAFETY, FACTS_FAQS, metadata

### Community 234 - "react"
Cohesion: 0.17
Nodes (6): JapaneseLandingPage(), NodeId, questions, results, KonestArchiveSection(), TabKey

### Community 237 - "Clones"
Cohesion: 0.20
Nodes (18): addClass(), Clones(), cloneDeep(), computeCloneCount(), destroy(), generate(), mount(), observe() (+10 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-1321`
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1209 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **78 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `consult/route.ts`, `HomeView.tsx`, `app/components/KonestArchiveSection.tsx`, `react`, `MarkdownRenderer.tsx`, `FadeIn`, `auth-options.ts`, `AestheticSiloNav`, `qa/[slug]/page.tsx`, `completions/route.ts`, `server.ts`, `verify-member/route.ts`, `article/[id]/page.tsx`, `suneung/page.tsx`, `HwataMessengerDock.tsx`, `evidenceQa.ts`, `server.ts`, `game/page.tsx`, `MessengerClient.tsx`, `seo.ts`, `dependencies`, `buildHwataCorsHeaders`, `prisma.ts`, `lead-notify/route.ts`, `LoungeClientView.tsx`, `consult/page.tsx`, `notice/[id]/page.tsx`, `warranty/page.tsx`, `PriceDirectoryClient.tsx`, `glossary/page.tsx`, `MembersAdminClient.tsx`, `src/components/Navbar.tsx`, `recorrection/page.tsx`, `clinic-facts/page.tsx`, `react`, `models/route.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **What connects `RFC-1321` to the rest of the system?**
  _1 weakly-connected nodes found - possible missing edges._
- **Should `lottie-player.js` be split into smaller, more focused modules?**
  _Cohesion score 0.012476722532588455 - nodes in this community are weakly interconnected._
- **Why does `G()` connect `.frame` to `Sortable.min.js`, `accessories-fx6.js`, `a`, `.frame`, `splide-extension-video.min.js`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `mir_common.js` be split into smaller, more focused modules?**
  _Cohesion score 0.023529411764705882 - nodes in this community are weakly interconnected._
- **Why does `styles()` connect `Slide$1` to `lottie-player.js`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `Sortable.min.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10853658536585366 - nodes in this community are weakly interconnected._