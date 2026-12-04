/* ===================================================================
   사주 · 토정비결  —  계산과 풀이
   외부 API 없이 브라우저 안에서 모두 계산합니다.
   1) 만세력 : 년주(입춘 기준) · 월주(24절기 절입) · 일주(율리우스 적일) · 시주(오자둔법)
   2) 음양력 : 한국천문연구원(KARI) 음양력 규칙을 따른 내장 음력표 1929~2031
   3) 토정비결 : 전통 작괘법(세는나이+태세수, 음력 생월 날수+월건수, 음력 생일+일진수) → 144괘
   =================================================================== */

/* ---------- 0. 자료 ---------- */
/* 24절기 절입 시각: 1929~2031년, 해마다 24개, 1월 1일 0시(한국시각)부터 지난 '분'을 36진수 5자리로 저장 */
var TERMS_Y0 = 1929;
var TERMS_STR = "005qw00m3t012ik01izu01zl702gax02x6103e6803vbq04cll04tz905bfb05swi06adg06rsk0794s07qcq087g308ody0956s09lue0a2dz0aitw0az7s0060f00mdl012s301j9o01zut02gku02xfp03eg503vlf04cvi04u8y05bp505t6806an706s2a079ef07qmh087pp08onq095gf09m490a2nn0aj3s0azhh006aa00mn80131v01jj70204g02gu802xpa03eph03vuz04d4t04uik05byi05tfw06awo06sc0079o207qw9087ze08oxi095q609me10a2xg0ajdk0azr9006k100mwz013bm01jsx020e602h3y02xyy03ez803w4n04den04us805c8f05tpl06b6n06slp079y007r5w0889908p73095zx09mnj0a3730ajn00b00w005pi00m2n012h401iyn01zjq02g9q02x4l03e5103vac04ckf04ty005be705svg06acd06rrl0793o07qbt087ew08ocz0955j09lte0a2cp0aisv0az6h005zd00mc9012r001j8a01ztn02gjc02xeg03eek03vk304ctv04u7m05bnl05t4y06als06s11079d607qla087oi08omi095f909m2z0a2mh0aj2i0azgb0069000mm20130n01ji20203802gt402xo003eob03vtm04d3m04uh405bxc05teg06avk06san079mz07quz087yd08owa095p309mcr0a2w90ajc70azpz006il00mvn013a401jrk020co02h2l02xxh03ext03w3704dd604uqt05c6x05to906b5506ski079wm07r4w0888108p67095ys09mmp0a35z0ajm50azzp005oj00m1c012g101ix801zij02g8802x3c03e3h03v9104civ04twl05bcn05stx06aau06rq00792907qaa087dn08obl0954g09ls50a2bq0airo0az5k005y500mb9012pp01j7601zs802gi502xcy03edc03vil04csn04u6405bmd05t3h06akj06rzn079bw07qjy087n908ola095e209m1x0a2le0aj1i0azfa0068100ml0012zk01jgu0201z02grp02xml03emr03vs504d1y04ufn05bvn05td206atx06s9c079lf07qtq087wx08ov4095nt09mbq0a2v50ajbc0azp1006hv00mur0139f01jqn020bv02h1i02xwh03ewl03w1y04dbs04upe05c5i05tmq06b3s06six079va07r3b0886r08p4n095xk09ml70a34t0ajkq0azyn005n900m0f012ev01iwd01zhe02g7c02x2503e2i03v7p04chq04tv605bbc05ssi06a9i06rop0790w07q93087cb08oag0953509lr20a2ag0aiqm0az4b005x500ma2012or01j6101zrb02gh002xc103ec403vhk04cr904u4x05bkt05t2506aiw06ry7079ab07qij087lt08ojy095cr09m0n0a2k60aj0b0aze40066v00mjv012yh01jft0200z02gqq02xlm03elu03vr404d1104uei05bun05tbq06ass06s7t079k607qs6087vm08otl095mi09ma90a2tw0aj9v0aznr006ge00mti0137y01jpe020af02h0b02xv403evf03w0p04dao04uo805c4c05tlm06b2i06sht079tw07r250885b08p3i095w509mk40a33h0ajjp0azxc005m800lz3012dt01iv101zgb02g5y02x1003e1303v6l04cgc04tu205ba005srb06a8606rne078zk07q7n087ay08o8y0951s09lpj0a2940aip40az31005vq00m8u012ne01j4u01zpy02gft02xan03eay03vg604cq604u3l05bjt05t0w06ahy06rx10799c07qhd087kq08oiq095bj09lzc0a2iv0aiyx0azcr0065g00mii012x101jee01zzi02gpa02xk503ekc03vpo04czi04ud405bt405tai06arc06s6r079iv07qr7087uf08osn095lc09m9a0a2so0aj8u0azmh006fb00ms50136t01jo00209902gyw02xtw03etz03vzf04d9804umv05c2x05tk706b1706sge079sq07r0t0884908p28095v509miu0a32h0ajie0azwa005ku00lxx012cc01its01zes02g4p02wzg03dzu03v5104cf304tsj05b8s05spx06a6y06rm5078ye07q6k0879v08o800950s09lop0a2860aiob0az21005uu00m7r012mc01j3l01zoq02gee02x9b03e9e03ver04coi04u2605bi305szh06aga06rvn0797r07qg2087jc08ohj095ac09lyb0a2hu0aiy20azbu0064n00mhl012w701jdf01zyk02go702xj203ej503voe04cy804ubq05brv05t9006aq306s58079hm07qpo087t708or6095k609m7x0a2rl0aj7l0azlj006e500mra0135o01jn40208302gxx02xsm03esw03vy104d7z04ulg05c1k05tit06azs06sf4079rb07qzm0882w08p14095tu09mht0a3180ajhg0azv4005jz00lwv012bj01isq01ze002g3m02wyl03dym03v4104cdq04trd05b7905sol06a5e06rkp078wv07q530878f08o6k094zf09lna0a26v0aimz0az0t005tk00m6m012l501j2j01znn02gdg02x8903e8h03vdo04cnl04u0z05bh505sy606af806rua0796n07qep087i608og80959609lx00a2go0aiwr0azan0063b00mgd012ut01jc601zx602gmy02xhp03ehw03vn404cwz04uai05bqi05t7t06aoo06s41079g607qoj087rr08oq3095it09m6v0a2qb0aj6l0azk9006d500mpz0134n01jlr0206z02gwj02xrh03eri03vww04d6m04uka05c0a05thl06ayj06sdr079q107qy50881l08ozl095sk09mgb0a2zz0ajg00aztx005ik00lvp012a501irk01zck02g2e02wx403dxe03v2j04ccj04tpy05b6505sn906a4c06rjh078vt07q3x0877b08o5e094y809lm40a25n0ails0ayzl005sd00m5d012jy01j1901zmd02gc102x6w03e6y03vc804cly04tzj05bfg05swt06adm06rt00795507qdi087gr08of10957t09lvu0a2fb0aivj0az9a0062500mf1012tp01jaw01zw302glo02xgk03egl03vlv04cvn04u9505bp705t6d06ane06s2l079f007qn4087qp08ooq095hr09m5i0a2p60aj550azj2006bm00moq0133301jki0205g02gva02xpy03eq803vvd04d5c04uir05byw05tg306ax406sce079op07qwz0880c08oym095rf09mff0a2yw0ajf30azsr005hk00luf0129001iq601zbc02g0x02wvu03dvv03v1904cay04tom05b4i05slv06a2o06ri1078u707q2h0875u08o42094wy09lkx0a24j0aikp0ayyj005rb00m4a012it01j0201zl502gas02x5l03e5p03vav04ckq04ty505bea05svd06acg06rrk0793z07qc1087fl08odo0956q09luk0a2eb0aiue0az8d0061100me4012si01j9v01zur02gkh02xf403ef903vkd04cu704u7n05bnp05t4z06alx06s1b079dj07qlx087p808onl095gd09m4h0a2ny0aj4a0azhz006aw00mnr0132f01jjj0204p02gu702xp303eoz03vub04d3y04uhk05bxh05tet06avq06sb1079nc07qvk087z108ox6095q509mdz0a2xn0ajdq0azrn005gc00ltf0127w01ip901zaa02g0202wur03duy03v0204c9z04tnb05b3g05ski06a1l06rgq078t407q190874r08o2w094vv09ljr0a23e0aijj0ayxe005q500m36012ho01iz001zk202g9r02x4i03e4l03v9s04cjh04twz05bcv05su506aay06rqb0792g07qav087e608ocj0955d09lti0a2d10aitd0az730060000mcv012rj01j8o01ztu02gjc02xe803ee603vjg04ct504u6n05bmm05t3t06aks06rzz079cd07qki087o208om5095f809m320a2mt0aj2u0azgt0069g00mmk0130x01jib0203702gsz02xnm03enu03vsx04d2v04ug805bwf05tdk06aum06s9u079m607que087xt08ow1095ow09mcw0a2wf0ajcn0azqf005f800ls60126r01inz01z9202fyo02wti03dti03uyt04c8h04tm305b1z05sjc06a0506rfj078ro07q000873c08o1l094ug09lig0a2200aii80ayw1005ov00m1u012gg01ixo01zit02g8e02x3803e3903v8f04ci704tvm05bbp05sst06a9w06rp10791h07q9l087d608ob80954b09ls40a2bv0airw0az5v005yh00mbl012py01j7b01zs702ghy02xck03ecq03vhs04crn04u5105bl405t2c06ajc06ryp079b007qjf087mu08ol7095e109m250a2ln0aj1x0azfl0068f00ml9012zu01jgx0202202grj02xme03emb03vrn04d1904uew05bus05tc506at106s8f079kq07qt1087wj08ous095nr09mbp0a2vc0ajbh0azpb005e000lqz0125f01imo01z7n02fxb02ws003ds403ux804c7404tkh05b0n05shq069yv06re0078qh07pym0872808o0e094tg09lhe0a2140aih90ayv6005nv00m0x012fb01iwm01zhi02g7502x1r03e1t03v6w04cgm04tu205ba005sra06a8506rnk078zs07q88087bl08oa10952x09lr40a2ao0air30az4u005xs00man012pa01j6c01zrg02ggv02xbn03ebh03vgp04cq904u3s05bjo05t0x06ahw06rx70799m07qhv087lh08ojn095cr09m0n0a2kf0aj0j0azej0067700mkb012yp01jg10200x02gqm02xl703elb03vqa04d0504udf05btk05tan06arr06s6z079jf07qro087v808oth095mh09mah0a2u40ajac0azo6005cz00lpy0124h01ilq01z6r02fwd02wr403dr303uwa04c5w04tje05az805sgi069xa06rcp078ou07pxa0870n08nz1094ry09lg30a1zo0aig00ayts005mo00lzl012e801ive01zgj02g6202x0w03e0t03v6004cfo04tt305b9105sq506a7406rma078yp07q6u087ah08o8m0951s09lpp0a29j0aipn0az3o005wb00m9f012nr01j5401zpy02gfo02xa803ead03vfc04cp704u2i05bil05szq06agq06rw10798c07qgp087k508oij095bg09lzl0a2j60aizi0azda0066600mj2012xm01jeq01zzt02gpa02xk203ejy03vp804cyt04ucf05bsa05t9n06aqh06s5w079i407qqh087tw08os6095l409m940a2ss0aj900azmv005bo00lon0123701ikf01z5g02fv102wpr03dps03uuw04c4p04ti205ay605sfa069wd06rbj078o007pw5086zr08nxv094qy09let0a1yl0aieo0ayso005lc00lyh012cv01iu801zf402g4t02wze03dzg03v4g04ce704trk05b7k05sor06a5o06rl3078xc07q5s0879708o7n0950i09lop0a2880aiol0az2b005v800m82012mp01j3s01zow02gec02x9503e8y03ve704cnr04u1a05bh505syg06afd06rur0797507qfh087j208ohc095af09lyd0a2i30aiy70azc30064r00mhr012w501jde01zya02gny02xij03ein03vno04cxi04uau05bqz05t8206ap806s4g079gy07qp8087sv08or4095k709m870a2rw0aj820azlx005am00lnl0121z01ij601z4302fto02woc03doc03utg04c3504tgm05awj05sdu069uo06ra3078mb07pus086y708nwo094pl09ldt0a1xe0aids0ayrk005kg00lxb012bw01isy01ze102g3f02wy603dy003v3604ccs04tq805b6605sne06a4e06rjn078w307q4c0878008o68094zf09lne0a27a0ainf0az1g005u300m77012li01j2t01znk02gd602x7m03e7o03vck04cmc04tzl05bfp05swu06adx06rt90795p07qe4087hp08og30959409lx90a2gx0aix80azb20063w00mgt012vc01jcg01zxf02gmv02xhj03ehd03vmi04cw104u9k05bpe05t6q06anl06s32079fc07qnt087rb08opq095ip09m6u0a2qh0aj6s0azkm0059g00lme0120y01ii401z3502fsn02wnd03dn903usc04c2004tfc05avc05scf069th06r8o078l607pte086x308nvb094oj09lch0a1wc0aich0ayqi005j600lwa012an01irz01zcs02g2g02wwy03dwz03v1w04cbm04tov05b4u05sly06a2v06ri7078uj07q2z0876h08o4z094xz09lm90a25w0aimc0az05005t200m5x012kj01j1l01zmm02gc002x6r03e6i03vbp04cl604tyo05beh05svr06acm06rs00794c07qcq087ga08oen0957r09lvu0a2fm0aivu0az9s0062j00mfk012tz01jb701zw302gln02xg703eg703vl704cuz04u8905bod05t5f06amk06s1r079e907qmh087q508ooe095hj09m5j0a2pc0aj5i0azji0058700lla011zo01igy01z1t02frf02wm003dlz03ur004c0o04te105aty05sb7069s206r7h078jp07ps6086vl08nu2094mz09lb70a1us0aib70ayp0005hy00luu0129h01iqk01zbo02g1202wvt03dvl03v0r04ca904tnq05b3l05skt06a1r06rh2078th07q1s0875g08o3p094ww09lkw0a24q0aikv0ayyv005rj00m4l012iy01j0701zl002gam02x5403e5503va104cju04tx205bd605su906abd06rqo0793607qbk087f808odm0956q09luu0a2ej0aiut0az8n0061e00meb012sr01j9v01zus02gk902xew03eer03vjv04ctg04u6y05bmt05t4506al006s0i079cs07qlb087ot08onb095gb09m4i0a2o50aj4i0azia0057500ljz011yi01ifk01z0k02fpy02wko03dki03upm04bz804tcn05asn05s9s069qv06r63078im07pqv086um08nsv094m409la40a1u10aia70ayo9005gw00lu00128b01ipl01zab02fzw02wua03du903uz404c8u04tm205b2305sj706a0806rfl078s007q0g0874108o2j094vm09ljw0a23m0aik10ayxw005qt00m3q012i901izb01zk902g9l02x4703e3x03v8z04cif04tvv05bbo05ssz06a9v06rpd0791q07qa9087du08oca0955e09ltk0a2db0aitl0az7i0060b00mda012rr01j8w01ztt02gj902xdt03edo03vin04csa04u5k05bll05t2n06ajs06rz0079bm07qjw087np08olz095f809m390a2n40aj3a0azhb0055z00lj2011xe01iep01yzi02fp402wjl03djk03uoh04by404tbe05ara05s8f069pb06r4p078h007ppj086t108nrl094km09l8x0a1sl0ai920aymv005ft00lso0127a01iob01z9d02fyp02wtf03dt503uya04c7p04tl505b0x05si5069z006red078qq07pz40872s08o16094ue09lij0a22f0aiio0aywo005pe00m2f012gs01ixy01zir02g8902x2q03e2o03v7k04cha04tuh05bak05srl06a8q06rny0790i07q8v087cl08oaz0954609lsb0a2c50aisg0az6f005z600mc6012qk01j7q01zsj02gi002xci03ecd03vhd04cqy04u4d05bk805t1j06aie06rxv079a507qip087m608okp095dp09m1y0a2lm0aj210azfu0054s00lhn011w801id901yya02fnn02wib03di203un504bwo04ta305apz05s76069o706r3h078g007pob086s108nqb094jk09l7k0a1rh0ai7n0aylq005ee00lrj0125v01in501z7w02fxh02wrv03drt03uwm04c6b04tjg05azh05sgj069xm06rcx078pf07pxv0871k08o01094t609lhf0a2160aihj0ayvf005oa00m16012fo01iwr01zho02g7102x1m03e1c03v6d04cft04tt905b9005sqc06a7706rmq078z307q7o087ba08o9u0952y09lr60a2aw0air90az53005xw00mar012p801j6a01zr702ggk02xb503eay03vfz04cpk04u2v05biv05szz06ah306rwd0798z07qhb087l508ojh095ct09m0v0a2kt0aj0z0azf00053n00lgq011uz01ic801ywx02fmh02wgv03dgt03ulo04bvc04t8k05aoj05s5n069mm06r1z078ed07pmw086qg08np1094i509l6i0a1q80ai6q0aykl005dj00lqe0124y01ily01z6x02fw602wqt03dqg03uvi04c4w04tic05ay305sfd069w806rbo078o207pwk0870808nyp094rx09lg40a2010aigd0ayud005n600m06012ek01ivo01zgh02g5v02x0a03e0403v4x04cek04trq05b7r05sot06a5z06rl9078xw07q69087a308o8h0951s09lpx0a29u0aiq30az44005wu00m9x012o901j5g01zq802gfp02xa403e9y03vet04cod04u1o05bhj05syr06afn06rv50797h07qg3087jn08oi9095bb09lzn0a2jb0aizs0azdl0052j00lfd011tz01iaz01yw002flb02wfz03dfo03ukr04bu604t7k05and05s4k069lh06r0t078db07plp086pg08nnu094h509l590a1p80ai5g0ayjj005c800lpb0123n01ikv01z5m02fv402wpi03dpe03uu604c3u04tgy05awy05sdy069v006ra9078mt07pv8086yz08nxh094qq09lf00a1yv0aifa0ayt9005m200lz1012dg01iuk01zfd02g4q02wz803dyy03v3x04cdd04tqq05b6i05snt06a4n06rk6078wi07q540878o08o7a0950e09loq0a28g0aiow0az2r005vo00m8j012n201j4101zoz02ge902x8u03e8j03vdk04cn204u0e05bgc05sxh06aek06rtv0796g07qet087im08ogy095aa09lyc0a2ib0aiyi0azcl0051900led011sn01i9w01yum02fk502weh03def03uj704bsu04t6005am005s32069k306qzg078bw07pke086o108nml094fp09l400a1nr0ai480ayi3005b000lnx0122g01ijh01z4f02ftq02wob03dny03usz04c2c04tfr05avh05scs069tm06r95078lj07pu4086xs08nwc094pk09ldt0a1xn0aidz0ayrw005kp00lxm012c101it201zdw02g3802wxo03dxg03v2b04cbw04tp305b5305sm506a3b06rim078vb07q3q0877n08o62094zg09lnl0a27j0ainr0az1s005uf00m7g012lp01j2u01zni02gcz02x7b03e7603vbz04cll04tyu05bes05svz06acy06rsf0794u07qdh087h308ofs0958w09lxa0a2h00aixi0azbc0050900ld1011rk01i8i01ytf02fim02wd803dcu03uhw04bra04t4p05akh05s1q069io06qy4078al07pj2086mu08nlc094eo09l2w0a1mv0ai370ayh9005a000ln20121e01iii01z3602fsj02wmu03dmm03urb04c0w04te005au005sb0069s606r7g078k307psj086we08nux094oa09lck0a1wj0aicx0ayr0005jt00lwu012b701isb01zd002g2c02wwo03dwd03v1604cak04tnu05b3m05skv06a1r06rhb078tq07q2f0876208o4s094xx09lmc0a2630aimm0az0h005tf00m69012kt01j1r01zmp02gbw02x6g03e6103vaz04ckd04txo05bdh05sun06abn06rr00793m07qc2087fy08oee0957t09lvz0a2fz0aiw80azac004z100lc4011qf01i7n01ysb02fht02wc403dc003ugp04bqb04t3d05ajb05s0a069hb06qwl0789307phl086lc08njy094d809l1l0a1lh0ai1y0ayfx0058t00llr0120901iha01z2502frg02wly03dll03uqj04bzv04td705asv05sa4069qw06r6e078iq07prd086v008nto094mx09lbb0a1v60aibo0aypm005ii00lve0129v01iqu01zbo02g0x02wvd03dv103uzx04c9e04tmm05b2j05sjm06a0q06rg0078sn07q110874z08o3e094wt09lkz0a2510ailb0ayzf005s400m58012jh01j0o01zlb02gar02x5103e4v03v9l04cj704twe05bcc05sth06aah06rpw0792b07qaw087ej08od60956b09lup0a2eg0aiuz0az8u004xs00lao011p801i6701yr402fgc02wax03dai03ufi04bou04t2805ahz05rz9069g506qvn0788307pgn086kd08niw094c609l0f0a1kb0ai0o0ayep0057h00lkh011yv01ifz01z0q02fq202wkf03dk603uow04byf04tbj05ari05s8i069po06r4y078hn07pq3086u108nsj094ly09la60a1u60aiah0ayoj005h900lua0128l01ipp01zad02fzr02wu203dts03uyk04c8104tl905b1305sib069z806ret078r907q000873o08o2g094vm09lk20a23t0aikb0ayy4";
/* 음력표: 1929~2031년, 해마다 8자리 16진수 (윤달·월별 대소·연도 일수) */
var LUNAR_Y0 = 1929;
var LUNAR_HEX = "82c40497,82fe6656,82c40e4a,c2c60ea5,830156a9,82c605b5,82c402b6,c30138ae,82c4092e,83017c8d,82c40c95,c2c40d4a,83016d8a,82c60b69,82c6056d,c301425b,82c4025d,82c4092d,83002d2b,c2c40a95,83007d55,82c40b4a,82c60b55,c3015555,82c604db,82c4025b,83013857,c2c4052b,83008a9b,82c40695,82c406aa,c3006aea,82c60ab5,82c404b6,83004aae,c2c60a57,82c40527,82fe3726,82c60d95,c30076b5,82c4056a,82c609ad,830054dd,c2c404ae,82c40a4e,83004d4d,82c40d25,c3008d59,82c40b54,82c60d6a,8301695a,c2c6095b,82c4049b,83004a9b,82c40a4b,c300ab27,82c406a5,82c406d4,83026b75,c2c402b6,82c6095b,830054b7,82c40497,c2c4064b,82fe374a,82c60ea5,830086d9,c2c605ad,82c402b6,8300596e,82c4092e,c2c40c96,83004e95,82c40d4a,82c60da5,c3002755,82c4056c,83027abb,82c4025d,c2c4092d,83005cab,82c40a95,82c40b4a,c3013b4a,82c60b55,8300955d,82c404ba,c2c60a5b,83005557,82c4052b,82c40a95,c3004b95,82c406aa,82c60ad5,830026b5,c2c404b6,83006a6e,82c60a57,82c40527,c2fe56a6,82c60d93,82c405aa,83003b6a".split(",").map(function (h) { return parseInt(h, 16); });

var GAN = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"];
var GAN_HAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
var JI = ["자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"];
var JI_HAN = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
var GAN_OH = ["목", "목", "화", "화", "토", "토", "금", "금", "수", "수"];
var JI_OH = ["수", "토", "목", "목", "토", "화", "화", "토", "금", "금", "토", "수"];
var OH = ["목", "화", "토", "금", "수"];

/* ---------- 1. 율리우스 적일 ---------- */
function jdn(y, m, d) {
  var a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3;
  return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
}
var JDN0 = jdn(1929, 1, 1);
function jdnToDate(n) {
  var a = n + 32044, b = Math.floor((4 * a + 3) / 146097), c = a - Math.floor(146097 * b / 4);
  var d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), m = Math.floor((5 * e + 2) / 153);
  var day = e - Math.floor((153 * m + 2) / 5) + 1;
  var month = m + 3 - 12 * Math.floor(m / 10);
  var year = 100 * b + d - 4800 + Math.floor(m / 10);
  return { y: year, m: month, d: day };
}
/* 일진(60갑자) : 2000-01-01 = 무오일로 검증된 기준식 */
function dayGZIndex(y, m, d) { return ((jdn(y, m, d) + 49) % 60 + 60) % 60; }
function gzText(idx) { return GAN[idx % 10] + JI[idx % 12]; }
function gzHan(idx) { return GAN_HAN[idx % 10] + JI_HAN[idx % 12]; }

/* ---------- 2. 음력표 ---------- */
var _cumLunar = {};
function ldat(y) { return LUNAR_HEX[y - LUNAR_Y0]; }
function lInterMonth(y) { return (ldat(y) >>> 12) & 0xF; }
function lDays(y, m, inter) {
  var v = ldat(y);
  if (m !== undefined && inter !== undefined) {
    if (inter && lInterMonth(y) === m) return ((v >>> 16) & 1) ? 30 : 29;
    return ((v >>> (12 - m)) & 1) ? 30 : 29;
  }
  return (v >>> 17) & 0x1FF;
}
function isLeapYear(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
function solarMonthDays(y, m) {
  if (m === 2) return isLeapYear(y) ? 29 : 28;
  return [31, 0, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
}
function cumLunar(y) { /* 1929년 음력 1월 1일 앞까지의 날수 */
  if (_cumLunar[y] !== undefined) return _cumLunar[y];
  var s = 0;
  for (var yr = LUNAR_Y0; yr < y; yr++) s += lDays(yr);
  _cumLunar[y] = s;
  return s;
}
function lDaysBeforeMonth(y, m, inter) {
  var days = 0;
  if (m > 0) {
    for (var bm = 1; bm <= m; bm++) days += lDays(y, bm, false);
    if (inter) {
      var im = lInterMonth(y);
      if (im > 0 && im < m + 1) days += lDays(y, im, true);
    }
  }
  return days;
}
/* 음력 1/1 을 1로 세는 날수 */
function absLunar(y, m, d, inter) {
  var n = cumLunar(y) + lDaysBeforeMonth(y, m - 1, true) + d;
  if (inter && lInterMonth(y) === m) n += lDays(y, m, false);
  return n;
}
/* 양력 1929-01-01 을 1로 세는 날수 */
function absSolar(y, m, d) { return jdn(y, m, d) - JDN0 + 1; }
var LUNAR_SOLAR_DIFF = absSolar(1929, 2, 10) - absLunar(1929, 1, 1, false); /* = 40 */

function solarToLunar(y, m, d) {
  var target = absSolar(y, m, d) - LUNAR_SOLAR_DIFF;
  var ly = (target >= absLunar(y, 1, 1, false)) ? y : y - 1;
  for (var mo = 12; mo >= 1; mo--) {
    var base = cumLunar(ly) + lDaysBeforeMonth(ly, mo - 1, true) + 1;
    if (target >= base) {
      var inter = false;
      if (lInterMonth(ly) === mo && target >= base + lDays(ly, mo, false)) inter = true;
      var start = base + (inter ? lDays(ly, mo, false) : 0);
      return { y: ly, m: mo, d: target - start + 1, inter: inter };
    }
  }
  return null;
}
function lunarToSolar(ly, lm, ld, inter) {
  var n = absLunar(ly, lm, ld, inter) + LUNAR_SOLAR_DIFF;
  return jdnToDate(JDN0 + n - 1);
}
/* 그 해 음력 달의 날수(평달) */
function lunarMonthDays(y, m) { return lDays(y, m, false); }

/* ---------- 3. 24절기 ---------- */
function termMinutes(y, i) {
  var p = ((y - TERMS_Y0) * 24 + i) * 5;
  return parseInt(TERMS_STR.substr(p, 5), 36);
}
/* 1929-01-01 0시(한국시각)부터 지난 분 */
function termAbsMin(y, i) { return (jdn(y, 1, 1) - JDN0) * 1440 + termMinutes(y, i); }
function termDate(y, i) {
  var total = (jdn(y, 1, 1) - JDN0) * 1440 + termMinutes(y, i);
  var rest = total % 1440;
  var base = jdnToDate(JDN0 + Math.floor(total / 1440));
  return { y: base.y, m: base.m, d: base.d, hh: Math.floor(rest / 60), mi: rest % 60 };
}
var TERM_NAMES = ["소한", "대한", "입춘", "우수", "경칩", "춘분", "청명", "곡우", "입하", "소만", "망종", "하지",
  "소서", "대서", "입추", "처서", "백로", "추분", "한로", "상강", "입동", "소설", "대설", "동지"];

/* ---------- 4. 사주팔자 ---------- */
/* 절(節) index → 월지 : 소한(0)=축, 입춘(2)=인, ... 대설(22)=자 */
function jeolBranch(i) { return (Math.floor(i / 2) + 1) % 12; }

function monthAndYearPillar(y, m, d, hh, mi) {
  var t = (jdn(y, m, d) - JDN0) * 1440 + hh * 60 + mi;
  var best = null, ipchun = null;
  [y - 1, y].forEach(function (yy) {
    for (var i = 0; i < 24; i += 2) {
      var tt = termAbsMin(yy, i);
      if (tt <= t && (best === null || tt > best.t)) best = { t: tt, y: yy, i: i };
    }
    var ti = termAbsMin(yy, 2); /* 입춘 */
    if (ti <= t && (ipchun === null || ti > ipchun.t)) ipchun = { t: ti, y: yy };
  });
  var branch = jeolBranch(best.i);
  var yearIdx = ((ipchun.y - 4) % 60 + 60) % 60;
  var yGan = yearIdx % 10;
  var inMonthGan = (yGan * 2 + 2) % 10;           /* 오호둔법: 인월의 천간 */
  var step = (branch - 2 + 12) % 12;
  var monthGan = (inMonthGan + step) % 10;
  return {
    yearIdx: yearIdx,
    monthGan: monthGan, monthBranch: branch,
    jeol: best, ipchun: ipchun,
    year: ipchun.y
  };
}

function hourBranchOf(h) {
  if (h === 23 || h === 0) return 0;
  return Math.floor((h + 1) / 2) % 12;
}

function computeSaju(o) {
  /* o: {y,m,d,lunar:bool,inter:bool,hour:number|null} */
  var solar, lunar, warn = [];
  if (o.lunar) {
    lunar = { y: o.y, m: o.m, d: o.d, inter: !!o.inter };
    solar = lunarToSolar(o.y, o.m, o.d, !!o.inter);
  } else {
    solar = { y: o.y, m: o.m, d: o.d };
    lunar = solarToLunar(o.y, o.m, o.d);
  }
  var hh = (o.hour === null || o.hour === undefined) ? 12 : o.hour;
  var my = monthAndYearPillar(solar.y, solar.m, solar.d, hh, 0);
  var dIdx = dayGZIndex(solar.y, solar.m, solar.d);
  var pillars = {
    year: my.yearIdx,
    month: null,
    day: dIdx,
    hour: null
  };
  var mIdx = null;
  for (var k = 0; k < 60; k++) if (k % 10 === my.monthGan && k % 12 === my.monthBranch) { mIdx = k; break; }
  pillars.month = mIdx;
  if (o.hour !== null && o.hour !== undefined) {
    var hb = hourBranchOf(o.hour);
    var hGan = ((dIdx % 10 % 5) * 2 + hb) % 10;
    var hIdx = null;
    for (var j = 0; j < 60; j++) if (j % 10 === hGan && j % 12 === hb) { hIdx = j; break; }
    pillars.hour = hIdx;
  }
  return {
    solar: solar, lunar: lunar, pillars: pillars,
    jeol: my.jeol, ipchun: my.ipchun, warn: warn
  };
}

/* 오행 세기 */
function ohaengCount(pillars) {
  var c = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  [["year", 0], ["month", 0], ["day", 0], ["hour", 0]].forEach(function (p) {
    var idx = pillars[p[0]];
    if (idx === null) return;
    c[GAN_OH[idx % 10]]++;
    c[JI_OH[idx % 12]]++;
  });
  return c;
}

/* 십신 대신 쓰는 '나'의 글자 풀이 */
var ILGAN_TEXT = {
  갑: { oh: "목", title: "큰 나무", body: "곧고 뻗어 나가는 사람입니다. 한번 세운 뜻은 쉽게 꺾이지 않고, 사람들 앞에 서서 이끄는 자리에 잘 어울립니다. 다만 고집이 세 보일 수 있으니 남의 말을 한 번 더 듣는 여유가 있으면 좋습니다." },
  을: { oh: "목", title: "풀과 꽃", body: "부드럽고 섬세하며 어디서든 잘 자라는 사람입니다. 사람 사이를 잇고 분위기를 부드럽게 만드는 재주가 있습니다. 다만 속마음을 너무 참으면 병이 되니, 하고 싶은 말은 부드럽게라도 꼭 하세요." },
  병: { oh: "화", title: "햇볕", body: "밝고 시원시원한 사람입니다. 감정이 얼굴에 그대로 나오고, 주변을 환하게 만드는 힘이 있습니다. 다만 화가 빨리 오르는 편이니 말이 나가기 전에 한 번만 숨을 고르세요." },
  정: { oh: "화", title: "촛불", body: "따뜻하고 정이 많으며 한 사람에게 깊은 사람입니다. 겉으로는 조용해도 속은 뜨겁고, 맡은 일을 끝까지 해 냅니다. 다만 혼자 오래 애태우지 말고 주변에 기대는 법을 익히면 좋습니다." },
  무: { oh: "토", title: "큰 산", body: "묵직하고 든든한 사람입니다. 좀처럼 흔들리지 않아 사람들이 의지하고, 어려운 일도 버텨 냅니다. 다만 변화에 몸이 느린 편이니 작은 것부터 새로 시도해 보세요." },
  기: { oh: "토", title: "기름진 밭", body: "포근하고 세심하며 사람을 잘 돌보는 사람입니다. 맡은 자리에서 꾸준히 쌓아 결과를 만듭니다. 다만 걱정이 많아 스스로를 몰아붙이기 쉬우니, 잘하고 있는 나를 자주 칭찬해 주세요." },
  경: { oh: "금", title: "무쇠", body: "결단이 빠르고 의리가 있는 사람입니다. 옳고 그름이 분명하고, 한번 정하면 밀고 나갑니다. 다만 말이 곧아 상처를 줄 수 있으니 표현만 조금 부드럽게 하면 큰 힘이 됩니다." },
  신: { oh: "금", title: "보석", body: "감각이 좋고 맺고 끊음이 분명한 사람입니다. 겉은 차분해도 속은 단단하고, 자기 기준이 뚜렷합니다. 다만 완벽을 바라다 지치기 쉬우니 적당함을 허락해 주세요." },
  임: { oh: "수", title: "큰 강", body: "생각이 넓고 지혜가 깊은 사람입니다. 흐르듯 유연하게 일을 풀어 내고, 큰 그림을 잘 그립니다. 다만 마음이 자주 바뀌니 중요한 결정은 하루 자리를 두고 다시 보세요." },
  계: { oh: "수", title: "비와 이슬", body: "조용하지만 스며드는 사람입니다. 관찰이 세밀하고 마음이 깊어, 말없이도 사람을 잘 챙깁니다. 다만 생각이 많아 혼자 끙끙대기 쉬우니, 꺼내 놓고 이야기하면 일이 풀립니다." }
};

/* ---------- 5. 토정비결 ---------- */
var GAN_NUM = [9, 8, 7, 6, 5, 9, 8, 7, 6, 5];              /* 천간 선천수 */
var JI_SEON = [9, 8, 7, 6, 5, 4, 9, 8, 7, 6, 5, 4];         /* 지지 선천수 (월건수) */
var JI_TAESE = [11, 13, 10, 10, 13, 9, 9, 13, 12, 12, 13, 11]; /* 지지 태세수 */

function taeseNum(gz) { return GAN_NUM[gz % 10] + JI_TAESE[gz % 12]; }
function wolgeonNum(gz) { return GAN_NUM[gz % 10] + JI_SEON[gz % 12]; }
function iljinNum(gz) { return GAN_NUM[gz % 10] + JI_TAESE[gz % 12] - 2; }

/* 그 해 음력 m월의 월건(간지 index) : 음력 1월=인월, 연간으로 정함 */
function lunarMonthGZ(yearIdx, m) {
  var yGan = yearIdx % 10;
  var inGan = (yGan * 2 + 2) % 10;
  var branch = (m + 1) % 12;
  var gan = (inGan + (branch - 2 + 12) % 12) % 10;
  for (var k = 0; k < 60; k++) if (k % 10 === gan && k % 12 === branch) return k;
  return 0;
}

function computeTojeong(birth, targetYear) {
  /* birth: {lunar:{y,m,d,inter}} */
  var L = birth.lunar;
  var lm = L.m;             /* 윤달이면 평달로 계산 (전통 방식) */
  var ldRaw = L.d;
  var tyIdx = ((targetYear - 4) % 60 + 60) % 60;
  var age = targetYear - L.y + 1;
  var tae = taeseNum(tyIdx);

  var mdays = lunarMonthDays(targetYear, lm);
  var day = ldRaw;
  var clamped = false;
  if (day > mdays) { day = mdays; clamped = true; }

  var wgz = lunarMonthGZ(tyIdx, lm);
  var wnum = wolgeonNum(wgz);
  var solTarget = lunarToSolar(targetYear, lm, day, false);
  var igz = dayGZIndex(solTarget.y, solTarget.m, solTarget.d);
  var inum = iljinNum(igz);

  var sang = ((age + tae - 1) % 8 + 8) % 8 + 1;
  var jung = ((mdays + wnum - 1) % 6 + 6) % 6 + 1;
  var ha = ((day + inum - 1) % 3 + 3) % 3 + 1;

  return {
    code: "" + sang + jung + ha,
    sang: sang, jung: jung, ha: ha,
    age: age, tae: tae, taeGZ: tyIdx,
    mdays: mdays, wnum: wnum, wgz: wgz,
    day: day, dayRaw: ldRaw, clamped: clamped,
    inum: inum, igz: igz, solTarget: solTarget, targetYear: targetYear,
    lunarMonth: lm
  };
}

/* ---------- 6. 괘 풀이 글 ---------- */
/* 상괘 1~8 = 주역 팔괘 선천 순서(건·태·리·진·손·감·간·곤) */
var GUA = [
  null,
  {
    han: "乾爲天", kr: "건위천", sub: "하늘처럼 크게 트이는 해", el: "하늘",
    total: [
      "하늘의 기운이 힘차게 올라가는 해입니다. 벌여 둔 일이 빠르게 모양을 갖추니 마음먹은 대로 밀고 나가 보세요.",
      "하늘의 기운이 넓게 트이는 해입니다. 서두르지 않아도 일이 제 갈 길을 찾으니 한 걸음씩 올라가면 됩니다.",
      "하늘의 기운이 높이 쌓이는 해입니다. 당장 눈에 띄지 않아도 뒤로 갈수록 크게 열리니 기초를 단단히 하세요."
    ],
    money: [
      "들어오는 돈이 빠르게 늘어나는 해입니다. 다만 손이 커지기 쉬우니 큰 지출은 하루 더 생각하고 결정하세요.",
      "재물의 흐름이 고르게 좋습니다. 새로 시작한 일이 소득으로 이어지니 번 만큼 차곡차곡 모아 두세요.",
      "큰 재물은 늦게 옵니다. 조급히 욕심내기보다 이미 가진 것을 단단히 지키는 편이 이롭습니다."
    ],
    health: [
      "기운이 넘쳐 활동이 많아지는 해입니다. 무리한 일정은 몸에 부담이 되니 잠을 줄이지 마세요.",
      "몸의 균형이 좋은 편입니다. 바쁘다는 이유로 끼니를 거르지 말고 가볍게라도 몸을 움직이세요.",
      "큰 탈은 없지만 기운이 천천히 오릅니다. 무리하지 말고 규칙적으로 지내면 한 해가 편안합니다."
    ],
    people: [
      "사람들이 먼저 다가오는 해입니다. 다만 약속을 서두르면 오해가 생기니 말과 시간을 아끼지 마세요.",
      "웃사람과 아랫사람 모두에게 신뢰를 얻습니다. 도움을 청할 일이 있으면 망설이지 말고 말씀하세요.",
      "인연은 조용히 깊어집니다. 새로 사귀기보다 오래된 사람과의 관계를 다지면 큰 힘이 됩니다."
    ],
    advice: [
      "크게 벌이고 크게 얻는 해입니다. 다만 뛰기 전에 한 번 숨을 고르면 더 멀리 갑니다.",
      "오르는 기운을 믿되 서두르지는 마세요. 할 일을 순서대로 하면 원하는 곳에 닿습니다.",
      "때를 기다리는 지혜가 필요한 해입니다. 지금 쌓은 것이 내년의 큰 그릇이 됩니다."
    ]
  },
  {
    han: "兌爲澤", kr: "태위택", sub: "기쁨과 인연이 모이는 해", el: "연못",
    total: [
      "사람과 웃음이 모이는 해입니다. 모임과 만남에서 좋은 소식이 생기니 먼저 다가가 인사하세요.",
      "기쁨이 골고루 퍼지는 해입니다. 좋아하는 일에 마음을 쓰면 그 자리에서 뜻밖의 도움을 만납니다.",
      "즐거움은 뒤쪽에서 커지는 해입니다. 서두르지 말고 사람과의 약속을 소중히 지키면 웃을 일이 생깁니다."
    ],
    money: [
      "작은 돈이 자주 들어오는 해입니다. 사람을 통해 오는 소득이 있으니 인연을 소홀히 하지 마세요.",
      "재물이 고르게 들어옵니다. 다만 즐기려는 마음에 씀씀이가 커지기 쉬우니 쓸 곳을 미리 정해 두세요.",
      "큰돈보다는 생활이 넉넉해지는 해입니다. 작은 이익도 확인하고 챙기면 연말에 제법 모입니다."
    ],
    health: [
      "기분이 좋아지면 몸도 가벼워지는 해입니다. 다만 모임이 잦아 과음과 야식을 조심하세요.",
      "크게 나쁘지 않은 한 해입니다. 즐거운 자리에서도 자는 시간만은 지키면 컨디션이 유지됩니다.",
      "기운이 천천히 돌아옵니다. 웃는 일이 약이 되니 사람 만나는 시간을 일부러라도 가지세요."
    ],
    people: [
      "새로운 인연이 즐거운 자리에서 생깁니다. 처음 만난 사람에게 먼저 말을 건네 보세요.",
      "가족과 친구 사이에 화기(和氣)가 돕니다. 고맙다는 말을 아끼지 않으면 관계가 한 뼘 깊어집니다.",
      "오해가 풀리는 해입니다. 마음에 걸렸던 사람에게 먼저 연락하면 관계가 부드러워집니다."
    ],
    advice: [
      "좋은 기운은 나눌수록 커집니다. 기쁜 일을 혼자 담아 두지 말고 주변에 알리세요.",
      "사람을 통해 일이 풀리는 해입니다. 혼자 해결하려 하지 말고 도움을 청해 보세요.",
      "즐거움 속에서도 중심을 잡으세요. 재미있는 자리가 많을수록 쓸 돈과 쓸 시간을 정해 두면 좋습니다."
    ]
  },
  {
    han: "離爲火", kr: "리위화", sub: "밝게 드러나 이름을 얻는 해", el: "불",
    total: [
      "그동안 해 온 일이 밝게 드러나는 해입니다. 발표하고 알릴 일이 있다면 지금이 좋은 때입니다.",
      "빛이 고르게 비치는 해입니다. 무리하게 앞세우기보다 꾸준히 보여 주면 사람들이 알아봅니다.",
      "처음엔 조용해도 뒤에 크게 드러나는 해입니다. 준비한 것을 서두르지 말고 때를 기다리세요."
    ],
    money: [
      "이름이 오르면 돈도 따라오는 해입니다. 알려진 만큼 소득이 생기니 나를 드러내는 일을 두려워 마세요.",
      "재물이 꾸준히 늘어납니다. 다만 겉치레에 돈을 쓰면 남는 것이 적으니 실속을 챙기세요.",
      "큰 재물은 조금 늦습니다. 지금은 씨를 뿌리는 때이니 눈앞의 이익보다 다음을 보세요."
    ],
    health: [
      "몸에 열기가 오르기 쉬운 해입니다. 화가 나면 숨을 고르고, 매운 음식과 밤늦은 일을 줄이세요.",
      "기운은 좋으나 쉽게 지칩니다. 한 번에 오래 하기보다 자주 쉬어 가며 하세요.",
      "속이 답답한 일이 생기면 몸도 따라 처집니다. 마음에 담아 두지 말고 밖으로 꺼내세요."
    ],
    people: [
      "사람들 앞에 설 일이 많아지는 해입니다. 말 한마디가 크게 들리니 표현을 다듬으세요.",
      "나를 알아봐 주는 사람이 나타납니다. 좋은 인연은 놓치지 말고 자리를 만들어 보세요.",
      "가까운 사람과 부딪히기 쉬운 해입니다. 옳고 그름보다 서로의 사정을 먼저 헤아리면 풀립니다."
    ],
    advice: [
      "빛날수록 그림자도 짙어집니다. 앞에 나설수록 뒤에서 도와주는 사람을 챙기세요.",
      "보여 주는 일이 곧 기회입니다. 잘하는 것을 숨기지 말고 드러내 보세요.",
      "열기를 다루는 법이 열쇠입니다. 서두른 결정은 반나절만 미뤄도 실수가 줄어듭니다."
    ]
  },
  {
    han: "震爲雷", kr: "진위뢰", sub: "새 일이 크게 시작되는 해", el: "우레",
    total: [
      "우레처럼 새 일이 크게 시작되는 해입니다. 마음에 품어 둔 일이 있다면 지금 첫걸음을 떼세요.",
      "변화의 기운이 제법 큽니다. 갑작스러운 일이 생기면 놀라지 말고 흐름을 타면 됩니다.",
      "아래에서부터 움직이는 해입니다. 겉으로 드러나기 전에 이미 시작되었으니 준비를 서두르세요."
    ],
    money: [
      "새로 시작한 일에서 돈이 나옵니다. 다만 처음부터 크게 걸지 말고 작게 시험해 보세요.",
      "들어오고 나가는 일이 잦은 해입니다. 통장 흐름을 한 달에 한 번은 꼭 확인하세요.",
      "큰 지출이 생길 수 있는 해입니다. 결정 전에 하루 자리를 두고 다시 보면 실수를 막습니다."
    ],
    health: [
      "갑작스러운 움직임에 몸이 다칠 수 있는 해입니다. 운전과 계단에서 특히 조심하세요.",
      "기운이 오르내립니다. 잠을 충분히 자고 무리한 운동은 피하세요.",
      "몸이 보내는 신호를 무시하지 마세요. 피곤하면 바로 쉬는 것이 약입니다."
    ],
    people: [
      "사람 사이에 변화가 생깁니다. 좋은 변화로 만들려면 먼저 연락하고 먼저 웃으세요.",
      "새로 만난 사람이 오래 갈 인연이 됩니다. 첫 인상을 소중히 하세요.",
      "말 한마디로 다툼이 생기기 쉬운 해입니다. 모르면 묻고, 화나면 하루 뒤에 말하세요."
    ],
    advice: [
      "움직일 때는 과감하게, 멈출 때는 확실하게 하세요. 어중간한 것이 가장 힘듭니다.",
      "새 일은 혼자보다 함께할 때 더 튼튼합니다. 믿을 사람 한 명을 꼭 곁에 두세요.",
      "많이 움직이는 해이니 잃는 것도 있습니다. 큰일일수록 서류와 약속을 글로 남기세요."
    ]
  },
  {
    han: "巽爲風", kr: "손위풍", sub: "바람처럼 유연하게 통하는 해", el: "바람",
    total: [
      "바람이 길을 열어 주는 해입니다. 막혔던 곳을 돌아가면 길이 보이니 고집을 잠시 내려놓으세요.",
      "부드러운 흐름이 이어지는 해입니다. 서두르지 않아도 필요한 곳에 닿고 말이 잘 통합니다.",
      "바람이 서서히 부는 해입니다. 작은 변화를 계속 만들면 연말에 큰 차이로 남습니다."
    ],
    money: [
      "돈이 여러 곳에서 조금씩 들어오는 해입니다. 크지 않아도 모으면 제법 됩니다.",
      "통하는 곳에서 이익이 생깁니다. 사람을 소개받고 말을 잘하는 것이 곧 돈이 됩니다.",
      "크게 벌기보다 돌려 쓰는 해입니다. 지출을 줄이고 새는 곳부터 막으세요."
    ],
    health: [
      "찬 바람에 몸이 약해지기 쉬운 해입니다. 목과 어깨를 따뜻하게 하고 스트레칭을 하세요.",
      "기운이 고르게 흐릅니다. 걷기처럼 가벼운 운동을 꾸준히 하면 한 해가 가볍습니다.",
      "잔병이 오래 가기 쉬우니 초기에 병원에 가 보세요. 참는 것이 가장 나쁩니다."
    ],
    people: [
      "말이 잘 통하는 해입니다. 오래 미뤄 둔 연락을 지금 하면 좋은 답이 옵니다.",
      "중간에서 이어 주는 역할이 잘 맞습니다. 소개와 중재가 좋은 인연을 만듭니다.",
      "조용히 챙기는 마음이 전해집니다. 말보다 행동으로 보여 주면 관계가 깊어집니다."
    ],
    advice: [
      "강하게 밀지 말고 방향을 바꿔 보세요. 유연함이 이 해의 가장 큰 무기입니다.",
      "혼자 결정하기보다 한 사람에게 상의하세요. 듣는 사이에 답이 보입니다.",
      "작게 자주 하는 것이 이깁니다. 한 번에 크게 하려는 마음을 내려놓으세요."
    ]
  },
  {
    han: "坎爲水", kr: "감위수", sub: "지혜로 조심스레 건너는 해", el: "물",
    total: [
      "깊은 물을 건너는 해입니다. 겉은 조용해도 안으로 힘을 모아야 하니, 서두르지 말고 실속을 챙기세요.",
      "물이 흐르듯 지혜롭게 풀리는 해입니다. 어려운 일도 순서를 나누어 하면 어느새 지나갑니다.",
      "안으로 깊어지는 해입니다. 겉으로 드러나는 성과가 적어도 속은 단단해지니 조급해하지 마세요."
    ],
    money: [
      "들어오는 돈은 있지만 새는 곳도 있습니다. 생활비를 꼼꼼히 적어 보면 숨은 지출이 보입니다.",
      "큰돈보다 안전한 관리가 필요한 해입니다. 남의 권유로 하는 투자는 한 번 더 확인하세요.",
      "재물이 서서히 모입니다. 당장 눈에 띄지 않아도 연말에 보면 제법 쌓여 있습니다."
    ],
    health: [
      "찬 기운에 몸이 굳기 쉬운 해입니다. 아랫배와 허리를 따뜻하게 하고 무리한 다이어트는 피하세요.",
      "쉽게 피곤해지는 한 해입니다. 잠을 아끼지 말고 물을 자주 드세요.",
      "속이 쓰리거나 소화가 더딜 수 있습니다. 짜고 매운 음식을 줄이면 편안해집니다."
    ],
    people: [
      "사람을 가려서 사귀는 것이 좋습니다. 듣기 좋은 말보다 행동을 보세요.",
      "가까운 사람에게 마음을 터놓으면 큰 도움을 받습니다. 참지 말고 이야기하세요.",
      "오해가 생기기 쉬운 해입니다. 사실을 확인하고 나서 판단하세요."
    ],
    advice: [
      "한 발 물러서서 보는 지혜가 필요한 해입니다. 결정을 하루만 미뤄도 답이 보입니다.",
      "어려움이 와도 지나갑니다. 물처럼 돌아가면 결국 목적지에 닿습니다.",
      "지금은 모으는 때입니다. 사람도 돈도 실력도 쌓아 두면 다음 해에 크게 쓰입니다."
    ]
  },
  {
    han: "艮爲山", kr: "간위산", sub: "멈추고 지키며 다지는 해", el: "산",
    total: [
      "산처럼 자리를 지키는 해입니다. 새로 벌이기보다 하던 일을 단단히 다지면 한 해가 든든합니다.",
      "잠시 멈추는 것이 이로운 해입니다. 쉬는 동안 다음 길이 보이니 조급해하지 마세요.",
      "아래를 다지는 해입니다. 눈에 띄지 않아도 기초가 튼튼해지니 꾸준함을 의심하지 마세요."
    ],
    money: [
      "지키는 것이 곧 버는 해입니다. 새 투자보다 이미 있는 것을 관리하는 편이 낫습니다.",
      "재물의 흐름이 완만합니다. 큰 지출을 정리하면 마음이 가벼워지고 형편이 나아집니다.",
      "작은 이익이 쌓이는 해입니다. 아끼는 습관을 들이면 연말에 보람이 있습니다."
    ],
    health: [
      "허리와 무릎, 관절을 조심할 해입니다. 오래 앉아 있지 말고 틈틈이 일어나 움직이세요.",
      "몸을 크게 바꾸기보다 지금 상태를 유지하는 것이 좋습니다. 무리한 운동은 피하세요.",
      "기운이 안정적입니다. 규칙적으로 자고 먹으면 한 해 내내 컨디션이 좋습니다."
    ],
    people: [
      "오래된 인연이 힘이 되는 해입니다. 새 사람보다 늘 곁에 있던 사람에게 고마움을 전하세요.",
      "가족과의 시간이 약이 됩니다. 함께 밥을 먹는 것만으로도 관계가 좋아집니다.",
      "사람 사이에 선을 지키는 것이 편안합니다. 모든 부탁을 다 들어주지 않아도 괜찮습니다."
    ],
    advice: [
      "멈추는 것도 실력입니다. 하던 일이 막히면 잠시 놓아두고 다른 곳을 보세요.",
      "지킬 것을 정하고 나머지는 내려놓으세요. 무엇을 지킬지 정하면 마음이 편해집니다.",
      "급한 마음을 다스리면 손해 보는 일이 줄어듭니다. 서두르지 않는 것이 이 해의 복입니다."
    ]
  },
  {
    han: "坤爲地", kr: "곤위지", sub: "넓게 품고 차곡차곡 쌓는 해", el: "땅",
    total: [
      "땅처럼 넓게 품는 해입니다. 사람을 받아들이고 일을 쌓으면 연말에 큰 결실이 됩니다.",
      "안정된 흐름이 이어지는 해입니다. 크게 바꾸기보다 지금 하는 일을 꾸준히 이어 가세요.",
      "조용히 쌓이는 해입니다. 눈에 띄는 사건은 적어도 내실이 차오르니 마음을 놓으세요."
    ],
    money: [
      "꾸준히 모이는 해입니다. 매달 일정액을 떼어 두는 습관이 큰 힘이 됩니다.",
      "땅을 사고 집을 가꾸는 일에 이롭습니다. 생활을 넓히는 지출은 오래 남습니다.",
      "큰 이익보다 생활의 안정이 먼저입니다. 지출을 줄이면 그만큼 여유가 생깁니다."
    ],
    health: [
      "전체적으로 편안한 해입니다. 다만 먹는 양이 늘기 쉬우니 저녁을 가볍게 하세요.",
      "기운이 안정되어 있습니다. 산책처럼 가벼운 활동을 매일 하면 더 좋습니다.",
      "큰 병은 없으나 기운이 처지기 쉽습니다. 따뜻하게 입고 일찍 자는 것이 보약입니다."
    ],
    people: [
      "가족과 가까운 사람에게 복이 있는 해입니다. 함께하는 시간을 늘리세요.",
      "돌보는 사람이 복을 받습니다. 누군가를 챙기는 일이 결국 나에게 돌아옵니다.",
      "아랫사람과 후배에게 잘하면 큰 도움을 받습니다. 가르치고 나누는 자리를 만들어 보세요."
    ],
    advice: [
      "서두르지 말고 순서대로 하세요. 땅에 씨를 심으면 때가 되면 반드시 싹이 납니다.",
      "받는 것보다 주는 것이 이 해에 잘 맞습니다. 나누면 나눈 만큼 돌아옵니다.",
      "지금 자리를 지키는 것이 가장 큰 용기입니다. 옮기고 싶은 마음은 내년에 다시 보세요."
    ]
  }
];

/* 중괘 1~6 : 해의 기운이 가장 진한 때 */
var JUNG_TEXT = [
  "",
  "이 해의 기운은 1~2월에 가장 먼저 밝아집니다. 연초에 세운 계획이 한 해 전체를 끌고 가니, 새해 첫 달에 할 일을 정해 두세요.",
  "3~4월에 기운이 힘껏 올라옵니다. 봄에 시작한 일이 여름까지 이어지니 그때를 놓치지 마세요.",
  "5~6월에 일이 무르익습니다. 상반기 안에 매듭지을 일을 정해 두면 마음이 한결 가볍습니다.",
  "7~8월에 흐름이 크게 바뀝니다. 여름에 만나는 사람과 그때 내린 결정이 하반기를 좌우합니다.",
  "9~10월에 결실을 맺습니다. 가을에 확인해야 할 일을 미루지 말고 그 자리에서 매듭지으세요.",
  "11~12월에 기운이 깊어집니다. 연말로 갈수록 성과가 모이니 끝까지 마음을 놓지 마세요."
];
var H1_EARLY = "기운이 앞쪽에 모여 있습니다. 상반기에 움직이는 만큼 한 해가 커지니, 미뤄 둔 일이 있으면 봄에 시작하세요.";
var H1_LATE = "상반기는 준비하는 시간입니다. 조급하게 성과를 내려 하기보다 기초를 다지고 사람을 만나 두면 하반기에 빛을 봅니다.";
var H2_LATE = "하반기에 기운이 열립니다. 여름 이후에 시작한 일이 결실로 이어지니 그때까지 힘을 아껴 두세요.";
var H2_EARLY = "하반기는 다지는 시간입니다. 상반기에 이룬 것을 정리하고 지키는 데 마음을 쓰면 한 해가 안정됩니다.";
var STEP_TEXT = [
  "",
  "올해는 걸음이 빠릅니다. 결정하고 실행하기까지 사이를 짧게 가져가세요.",
  "올해는 걸음이 고릅니다. 서두르지도 늦지도 않게 하면 일이 물 흐르듯 풀립니다.",
  "올해는 걸음이 느립니다. 급한 마음이 앞서면 일이 꼬이니 천천히 가는 것이 이깁니다."
];

function buildTojeongText(tj) {
  var g = GUA[tj.sang], k = tj.ha - 1;
  return {
    code: tj.code,
    han: g.han, kr: g.kr, sub: g.sub, el: g.el,
    total: g.total[k],
    when: JUNG_TEXT[tj.jung],
    h1: tj.jung <= 3 ? H1_EARLY : H1_LATE,
    h2: tj.jung >= 4 ? H2_LATE : H2_EARLY,
    money: g.money[k],
    health: g.health[k],
    people: g.people[k],
    advice: g.advice[k]
  };
}

/* 오행 풀이 */
function ohaengComment(count, pillars) {
  var total = 0, keys = OH;
  keys.forEach(function (k) { total += count[k]; });
  var maxK = keys[0], minK = keys[0];
  keys.forEach(function (k) {
    if (count[k] > count[maxK]) maxK = k;
    if (count[k] < count[minK]) minK = k;
  });
  var txt = [];
  if (count[maxK] - count[minK] <= 1) {
    txt.push("다섯 기운이 고르게 섞여 있습니다. 어디로 치우치지 않아 어떤 일이든 무리 없이 해 내는 편입니다.");
  } else {
    txt.push(maxK + "(" + { 목: "木", 화: "火", 토: "土", 금: "金", 수: "水" }[maxK] + ") 기운이 가장 강합니다. " +
      { 목: "추진하고 키우는 힘", 화: "드러내고 따뜻하게 하는 힘", 토: "중심을 잡고 품는 힘", 금: "맺고 끊는 힘", 수: "헤아리고 흐르는 힘" }[maxK] + "이 앞서는 사람입니다.");
    if (count[minK] === 0) {
      txt.push(minK + " 기운은 하나도 없습니다. " +
        { 목: "새로 시작하는 일", 화: "기쁨과 표현", 토: "쉴 곳과 중심", 금: "정리와 결단", 수: "쉼과 생각" }[minK] + "을 일부러라도 채워 주면 마음이 한결 편해집니다.");
    } else {
      txt.push(minK + " 기운이 조금 아쉽습니다. " +
        { 목: "산책과 새 시도", 화: "사람 만나 웃는 일", 토: "규칙적인 식사와 휴식", 금: "정리 정돈과 결단", 수: "혼자 쉬는 시간" }[minK] + "을 곁들이면 균형이 잡힙니다.");
    }
  }
  return txt.join(" ");
}

/* ---------- 7. 결과 글 (복사용) ---------- */
function pillarLine(name, idx) {
  if (idx === null) return name + " 모름";
  return name + " " + gzText(idx) + "(" + gzHan(idx) + ")";
}
function sajuSummaryText(input, saju, tj, tjText) {
  var head = [];
  if (input.name) head.push(input.name);
  head.push(input.gender === "f" ? "여자" : "남자");
  head.push((input.lunar ? "음력" : "양력") + " " + input.y + "년 " + input.m + "월 " + input.d + "일" + (input.inter ? " 윤달" : ""));
  if (input.hour !== null) head.push(SIJIN[hourBranchOf(input.hour)].label + "(" + SIJIN[hourBranchOf(input.hour)].range + ")");
  else head.push("태어난 시간 모름");

  var L = saju.lunar;
  var lines = [];
  lines.push("🔮 사주 · 토정비결 (" + tj.targetYear + "년 " + gzText(((tj.targetYear - 4) % 60 + 60) % 60) + "년 기준)");
  lines.push("");
  lines.push(head.join(" · "));
  lines.push("음력 " + L.y + "년 " + (L.inter ? "윤" : "") + L.m + "월 " + L.d + "일");
  lines.push("");
  lines.push("[사주팔자]");
  var p = saju.pillars;
  lines.push(pillarLine("년주", p.year) + " · " + pillarLine("월주", p.month) + " · " + pillarLine("일주", p.day) + (p.hour === null ? "" : " · " + pillarLine("시주", p.hour)));
  var ig = p.day % 10;
  lines.push("");
  lines.push("[나를 뜻하는 글자] " + GAN[ig] + "(" + GAN_HAN[ig] + ") · " + ILGAN_TEXT[GAN[ig]].oh + " · " + ILGAN_TEXT[GAN[ig]].title);
  lines.push(ILGAN_TEXT[GAN[ig]].body);
  var c = ohaengCount(p);
  lines.push("");
  lines.push("[오행] 목" + c["목"] + " 화" + c["화"] + " 토" + c["토"] + " 금" + c["금"] + " 수" + c["수"]);
  lines.push(ohaengComment(c, p));
  lines.push("");
  lines.push("[토정비결 " + tj.targetYear + "년] " + tj.code + "괘 · " + tjText.han + "(" + tjText.kr + ") — " + tjText.sub);
  lines.push("총운: " + tjText.total);
  lines.push("재물운: " + tjText.money);
  lines.push("건강운: " + tjText.health);
  lines.push("대인·가정운: " + tjText.people);
  lines.push("올해의 조언: " + tjText.advice);
  lines.push("상반기: " + tjText.h1);
  lines.push("하반기: " + tjText.h2);
  lines.push("");
  lines.push("· 만세력과 토정비결로 본 풀이입니다. 재미와 참고로 봐 주세요.");
  return lines.join("\n");
}

/* ---------- 8. 시진 ---------- */
var SIJIN = [
  { label: "자시", range: "23:00~01:00", hour: 0 },
  { label: "축시", range: "01:00~03:00", hour: 2 },
  { label: "인시", range: "03:00~05:00", hour: 4 },
  { label: "묘시", range: "05:00~07:00", hour: 6 },
  { label: "진시", range: "07:00~09:00", hour: 8 },
  { label: "사시", range: "09:00~11:00", hour: 10 },
  { label: "오시", range: "11:00~13:00", hour: 12 },
  { label: "미시", range: "13:00~15:00", hour: 14 },
  { label: "신시", range: "15:00~17:00", hour: 16 },
  { label: "유시", range: "17:00~19:00", hour: 18 },
  { label: "술시", range: "19:00~21:00", hour: 20 },
  { label: "해시", range: "21:00~23:00", hour: 22 }
];

/* ---------- 9. 화면 ---------- */
var App = {
  state: { lunar: false, inter: false, gender: "m", targetYear: 2026, hour: null },
  last: null
};

function $(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

function fillSelect(sel, from, to, suffix, def, ph) {
  var html = ph ? '<option value="0">' + ph + "</option>" : "";
  for (var v = from; v <= to; v++) html += '<option value="' + v + '"' + (v === def ? " selected" : "") + ">" + v + suffix + "</option>";
  sel.innerHTML = html;
}

function refreshDays(keep) {
  var y = +$("sel-year").value, m = +$("sel-month").value;
  var maxD;
  if (!y || !m) {
    if (App.state.lunar) $("btn-inter").classList.add("hidden");
    var prevAll = keep ? +$("sel-day").value : 0;
    fillSelect($("sel-day"), 1, 31, "일", prevAll > 31 ? 0 : prevAll, "일");
    $("lunar-note").textContent = "";
    return;
  }
  if (App.state.lunar) {
    var hasInter = lInterMonth(y) === m;
    if (!hasInter && App.state.inter) { App.state.inter = false; }
    $("btn-inter").classList.toggle("hidden", !hasInter);
    $("btn-inter").setAttribute("aria-pressed", App.state.inter ? "true" : "false");
    maxD = App.state.inter ? lDays(y, m, true) : lDays(y, m, false);
  } else {
    $("btn-inter").classList.add("hidden");
    App.state.inter = false;
    maxD = solarMonthDays(y, m);
  }
  var prev = keep ? +$("sel-day").value : 0;
  if (prev > maxD) prev = maxD;
  fillSelect($("sel-day"), 1, maxD, "일", prev, "일");
  $("lunar-note").textContent = App.state.lunar
    ? "음력 " + y + "년 " + m + "월은 " + maxD + "일까지 있습니다."
    : "";
}

function setSeg(groupId, val) {
  var g = $(groupId);
  Array.prototype.forEach.call(g.querySelectorAll("button"), function (b) {
    var on = b.getAttribute("data-val") === String(val);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function readInput() {
  var name = ($("inp-name").value || "").trim();
  return {
    name: name,
    gender: App.state.gender,
    lunar: App.state.lunar,
    inter: App.state.lunar && App.state.inter,
    y: +$("sel-year").value,
    m: +$("sel-month").value,
    d: +$("sel-day").value,
    hour: App.state.hour,
    targetYear: App.state.targetYear
  };
}

function pillarCard(name, idx) {
  if (idx === null) {
    return '<div class="pillar empty"><div class="pl-name">' + name + '</div><div class="pl-han">모름</div><div class="pl-oh">시간 미상</div></div>';
  }
  var g = idx % 10, j = idx % 12;
  return '<div class="pillar">' +
    '<div class="pl-name">' + name + '</div>' +
    '<div class="pl-big">' + GAN[g] + '<br>' + JI[j] + '</div>' +
    '<div class="pl-han">' + GAN_HAN[g] + JI_HAN[j] + '</div>' +
    '<div class="pl-oh"><span class="oh o-' + GAN_OH[g] + '">' + GAN_OH[g] + '</span><span class="oh o-' + JI_OH[j] + '">' + JI_OH[j] + '</span></div>' +
    '</div>';
}

function ohBar(count) {
  var max = 1;
  OH.forEach(function (k) { if (count[k] > max) max = count[k]; });
  return OH.map(function (k) {
    var w = Math.round((count[k] / max) * 100);
    return '<div class="ohrow"><div class="ohlabel">' + k + '</div>' +
      '<div class="ohtrack"><div class="ohfill f-' + k + '" style="width:' + Math.max(w, count[k] ? 8 : 0) + '%"></div></div>' +
      '<div class="ohnum">' + count[k] + '</div></div>';
  }).join("");
}

function showResult() {
  var input = readInput();
  /* 입력 검증 */
  if (!input.y || !input.m || !input.d) { toast("태어난 해·달·날을 모두 골라 주세요."); return; }
  if (input.y < 1930 || input.y > 2030) { toast("1930년부터 2030년 사이로 넣어 주세요."); return; }
  if (input.lunar && input.d > lunarMonthDays(input.y, input.m) && !App.state.inter) { toast("그 음력 달에 없는 날짜입니다."); return; }
  if (input.lunar && App.state.inter && lInterMonth(input.y) !== input.m) { toast("그 해에는 그 달의 윤달이 없습니다."); return; }

  var saju = computeSaju({ y: input.y, m: input.m, d: input.d, lunar: input.lunar, inter: input.inter, hour: input.hour });
  var tj = computeTojeong({ lunar: saju.lunar }, input.targetYear);
  var tjText = buildTojeongText(tj);
  var c = ohaengCount(saju.pillars);
  var ig = saju.pillars.day % 10;
  var il = ILGAN_TEXT[GAN[ig]];
  var L = saju.lunar;

  var head = [];
  if (input.name) head.push(esc(input.name) + " 님");
  head.push(input.gender === "f" ? "여자" : "남자");
  head.push((input.lunar ? "음력" : "양력") + " " + input.y + "년 " + input.m + "월 " + input.d + "일" + (input.inter ? " 윤달" : ""));
  if (input.hour !== null) head.push(SIJIN[hourBranchOf(input.hour)].label + " (" + SIJIN[hourBranchOf(input.hour)].range + ")");
  else head.push("태어난 시간 모름");
  var tgtGZ = gzText(((input.targetYear - 4) % 60 + 60) % 60);

  var html = "";
  html += '<div class="card tight">' +
    '<div class="sum">' + head.join(" · ") + '</div>' +
    '<div class="sum-sub">음력 ' + L.y + "년 " + (L.inter ? "윤" : "") + L.m + "월 " + L.d + "일 · " + input.targetYear + "년 " + tgtGZ + "년 기준</div>" +
    '</div>';

  /* 사주팔자 */
  html += '<div class="card">' +
    '<h2>사주팔자 <span class="h2s">여덟 글자</span></h2>' +
    '<div class="pillars">' +
    pillarCard("년주", saju.pillars.year) +
    pillarCard("월주", saju.pillars.month) +
    pillarCard("일주", saju.pillars.day) +
    pillarCard("시주", saju.pillars.hour) +
    '</div>' +
    '<p class="note">년주는 조상과 부모, 월주는 부모와 형제, 일주는 나와 배우자, 시주는 자녀와 말년을 봅니다.</p>' +
    '<p class="note">일주(日柱)의 윗글자 <b>' + GAN[ig] + '(' + GAN_HAN[ig] + ')</b>' + josa(GAN[ig], "가", "이") + ' 바로 ‘나’를 뜻하는 글자입니다.' +
    (saju.pillars.hour === null ? ' 태어난 시간을 몰라 시주는 비워 두었습니다.' : '') + '</p>' +
    '</div>';

  /* 일간 성격 */
  html += '<div class="card">' +
    '<h2>나를 뜻하는 글자 <span class="h2s">' + GAN[ig] + ' · ' + il.oh + '</span></h2>' +
    '<div class="ilgan"><div class="ilgan-head">' +
    '<div class="ilgan-badge o-' + il.oh + '">' + GAN_HAN[ig] + '</div>' +
    '<div class="ilgan-title">' + GAN[ig] + '(' + il.oh + ') · ' + il.title + '</div></div>' +
    '<p class="body">' + il.body + '</p></div>' +
    '</div>';

  /* 오행 */
  html += '<div class="card">' +
    '<h2>오행의 균형</h2>' +
    '<div class="ohbox">' + ohBar(c) + '</div>' +
    '<p class="body">' + ohaengComment(c, saju.pillars) + '</p>' +
    '</div>';

  /* 토정비결 */
  html += '<div class="card gua">' +
    '<div class="gua-head">' +
    '<div class="gua-code">' + tj.code + '<span class="gua-code-s">괘</span></div>' +
    '<div class="gua-name">' + tjText.han + '<span>' + tjText.kr + ' · ' + tjText.el + '</span></div>' +
    '</div>' +
    '<div class="gua-sub">' + tjText.sub + '</div>' +
    '<div class="gua-year">' + tj.targetYear + '년 ' + tgtGZ + '년 · 세는나이 ' + tj.age + '세 기준</div>' +

    '<h3>총운</h3><p class="body">' + tjText.total + '</p>' +
    '<h3>올해의 흐름</h3><p class="body">' + tjText.when + " " + STEP_TEXT[tj.ha] + '</p>' +
    '<div class="half"><div class="halfbox"><div class="half-t">상반기</div><p>' + tjText.h1 + '</p></div>' +
    '<div class="halfbox"><div class="half-t">하반기</div><p>' + tjText.h2 + '</p></div></div>' +
    '<h3>재물운</h3><p class="body">' + tjText.money + '</p>' +
    '<h3>건강운</h3><p class="body">' + tjText.health + '</p>' +
    '<h3>대인 · 가정운</h3><p class="body">' + tjText.people + '</p>' +
    '<h3>올해의 조언</h3><p class="body advice">' + tjText.advice + '</p>' +
    (input.inter ? '<p class="note">태어난 날이 음력 윤달이라, 토정비결은 전통 방식대로 같은 숫자의 평달(' + tj.lunarMonth + '월)로 계산했습니다.</p>' : '') +
    (tj.clamped ? '<p class="note">음력 생일이 30일인데 ' + tj.targetYear + '년 음력 ' + tj.lunarMonth + '월은 ' + tj.mdays + '일까지라 ' + tj.mdays + '일로 계산했습니다.</p>' : '') +
    '</div>';

  /* 산식 */
  var jeolD = termDate(tj.targetYear, 2);
  html += '<details class="card calc"><summary>계산 근거 보기</summary>' +
    '<div class="calcbody">' +
    '<p><b>1. 사주팔자</b><br>년주는 입춘(' + jeolD.y + '년 ' + jeolD.m + '월 ' + jeolD.d + '일 ' + pad2(jeolD.hh) + ':' + pad2(jeolD.mi) + ')을 해의 시작으로 봅니다. 월주는 24절기의 절입 시각으로 달을 나눕니다. 일주는 율리우스 적일(JDN ' + jdn(saju.solar.y, saju.solar.m, saju.solar.d) + ')로 60갑자를 셉니다(2000-01-01=무오일 기준). 시주는 일간에 따른 오자둔법으로 정합니다.</p>' +
    '<p><b>2. 음력 변환</b><br>양력 ' + saju.solar.y + '-' + pad2(saju.solar.m) + '-' + pad2(saju.solar.d) + ' → 음력 ' + L.y + '년 ' + (L.inter ? "윤" : "") + L.m + '월 ' + L.d + '일 (한국천문연구원 음양력 규칙)</p>' +
    '<p><b>3. 토정비결 작괘</b><br>' +
    '상괘 = (세는나이 ' + tj.age + ' + 태세수 ' + tj.tae + ') ÷ 8의 나머지 → ' + tj.sang + '<br>' +
    '중괘 = (' + tj.targetYear + '년 음력 ' + tj.lunarMonth + '월 날수 ' + tj.mdays + ' + 월건수 ' + tj.wnum + ') ÷ 6의 나머지 → ' + tj.jung + '<br>' +
    '하괘 = (음력 생일 ' + tj.day + ' + 일진수 ' + tj.inum + ') ÷ 3의 나머지 → ' + tj.ha + '<br>' +
    '세 수를 이어 ' + tj.code + '괘가 되었습니다. (나머지가 0이면 8·6·3으로 봅니다)</p>' +
    '<p class="note">괘 번호는 전통 작괘법으로 계산합니다. 상괘 여덟 가지는 주역 팔괘의 선천 순서(건·태·리·진·손·감·간·곤)에 맞추어 괘의 성격을 풀었습니다. 풀이 글은 그 괘의 짜임에 맞춰 이 앱이 우리말로 쓴 것이며, 옛 책의 원문을 그대로 옮긴 것은 아닙니다.</p>' +
    '</div></details>';

  html += '<div class="actions">' +
    '<button id="btn-copy" class="btn primary">결과 복사하기</button>' +
    '<button id="btn-again" class="btn ghost">다른 사람 풀이하기</button>' +
    '</div>';

  html += '<p class="foot">사주와 토정비결은 옛사람들이 즐기던 풀이입니다. 재미와 참고로 봐 주세요.</p>';

  $("result").innerHTML = html;
  $("result").hidden = false;
  $("screen-form").hidden = true;
  $("hero").hidden = true;
  window.scrollTo(0, 0);

  App.last = { text: sajuSummaryText(input, saju, tj, tjText) };

  $("btn-copy").addEventListener("click", copyResult);
  $("btn-again").addEventListener("click", resetAll);
}

function pad2(n) { return (n < 10 ? "0" : "") + n; }
/* 받침에 따라 조사를 고름 (가/이, 를/을) */
function josa(word, a, b) {
  var c = word.charCodeAt(word.length - 1);
  if (c < 0xac00 || c > 0xd7a3) return a;
  return ((c - 0xac00) % 28) ? b : a;
}

function copyResult() {
  if (!App.last) return;
  var text = App.last.text;
  function done() { toast("결과를 복사했어요. 카톡에 붙여 넣어 보세요."); }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
  } else {
    fallbackCopy(text, done);
  }
}
function fallbackCopy(text, done) {
  var ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "-1000px";
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  var ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
  document.body.removeChild(ta);
  if (ok) done(); else toast("복사가 안 되면 결과를 길게 눌러 선택해 주세요.");
}
function resetAll() {
  $("result").hidden = true;
  $("result").innerHTML = "";
  $("screen-form").hidden = false;
  $("hero").hidden = false;
  App.last = null;
  $("inp-name").value = "";
  App.state.lunar = false;
  App.state.inter = false;
  App.state.gender = "m";
  App.state.hour = null;
  setSeg("seg-cal", "solar");
  setSeg("seg-gender", "m");
  $("sel-year").value = "0";
  $("sel-month").value = "0";
  $("sel-hour").value = "-1";
  $("btn-inter").classList.add("hidden");
  refreshDays(false);
  window.scrollTo(0, 0);
}
var toastTimer = null;
function toast(msg) {
  var t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
}

function init() {
  fillSelect($("sel-year"), 1930, 2030, "년", 0, "년");
  fillSelect($("sel-month"), 1, 12, "월", 0, "월");
  fillSelect($("sel-day"), 1, 31, "일", 0, "일");
  $("sel-hour").innerHTML = '<option value="-1">모름 (시간을 모르겠어요)</option>' +
    SIJIN.map(function (s, i) { return '<option value="' + i + '">' + s.label + " · " + s.range + "</option>"; }).join("");
  $("sel-hour").addEventListener("change", function () {
    var v = +this.value;
    App.state.hour = v < 0 ? null : SIJIN[v].hour;
  });
  $("sel-year").addEventListener("change", function () { refreshDays(true); });
  $("sel-month").addEventListener("change", function () { refreshDays(true); });

  $("seg-gender").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    App.state.gender = b.getAttribute("data-val"); setSeg("seg-gender", App.state.gender);
  });
  $("seg-cal").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    App.state.lunar = b.getAttribute("data-val") === "lunar";
    setSeg("seg-cal", b.getAttribute("data-val"));
    $("btn-inter").classList.toggle("hidden", !App.state.lunar);
    if (App.state.lunar) $("btn-inter").classList.remove("hidden");
    refreshDays(true);
  });
  $("btn-inter").addEventListener("click", function () {
    App.state.inter = !App.state.inter;
    this.setAttribute("aria-pressed", App.state.inter ? "true" : "false");
    refreshDays(true);
  });
  $("seg-year").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    App.state.targetYear = +b.getAttribute("data-val"); setSeg("seg-year", App.state.targetYear);
  });
  $("btn-go").addEventListener("click", showResult);
  refreshDays(false);
  $("btn-inter").classList.add("hidden");
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
}
