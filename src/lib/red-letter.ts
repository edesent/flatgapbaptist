/**
 * The words of Jesus in red. This is the preview list, built up a little at a time.
 *
 * Each entry is keyed "book/chapter/verse". The value is one of:
 *   "all"                    the whole verse is red
 *   { words }                exactly these words are red, and the rest of the verse stays black
 *   "words just before"      everything after those words is red
 *   { after, until }         red begins after `after` and ends just before `until`
 * If the words given are not found in the verse exactly, nothing in that verse is made red.
 * Only colors are changed; the Bible text itself is never touched.
 */
type Rule = string | { words: string } | { after: string; until: string } | { parts: string[] };

const RED: Record<string, Rule> = {};

// Matthew 3:15. John the Baptist and the narrator stay black.
RED["matthew/3/15"] = { after: "unto him, ", until: " Then he suffered him" };

// Matthew 4. The words Jesus spoke, in the order they come.
RED["matthew/4/4"] = { words: "It is written, Man shall not live by bread alone, but by every word that proceedeth out of the mouth of God." };
RED["matthew/4/7"] = { words: "It is written again, Thou shalt not tempt the Lord thy God." };
RED["matthew/4/10"] = { words: "Get thee hence, Satan: for it is written, Thou shalt worship the Lord thy God, and him only shalt thou serve." };
RED["matthew/4/17"] = { words: "Repent: for the kingdom of heaven is at hand." };
RED["matthew/4/19"] = { words: "Follow me, and I will make you fishers of men." };

// Matthew 5:3-48. The sermon begins in verse 2, so verses 1 and 2 stay black.
for (let v = 3; v <= 48; v++) RED[`matthew/5/${v}`] = "all";

// Matthew 6:1-34. The whole chapter is the words of Jesus.
for (let v = 1; v <= 34; v++) RED[`matthew/6/${v}`] = "all";

// Matthew 7:1-27. The sermon continues; verses 28 and 29 are the narrator's words and stay black.
for (let v = 1; v <= 27; v++) RED[`matthew/7/${v}`] = "all";

// Matthew 8. The words Jesus spoke, in the order they come.
RED["matthew/8/3"] = { words: "I will; be thou clean." };
RED["matthew/8/4"] = { words: "See thou tell no man; but go thy way, shew thyself to the priest, and offer the gift that Moses commanded, for a testimony unto them." };
RED["matthew/8/7"] = { words: "I will come and heal him." };
RED["matthew/8/10"] = { words: "Verily I say unto you, I have not found so great faith, no, not in Israel." };
RED["matthew/8/11"] = "all";
RED["matthew/8/12"] = "all";
RED["matthew/8/13"] = { words: "Go thy way; and as thou hast believed, so be it done unto thee." };
RED["matthew/8/20"] = { words: "The foxes have holes, and the birds of the air have nests; but the Son of man hath not where to lay his head." };
RED["matthew/8/22"] = { words: "Follow me; and let the dead bury their dead." };
RED["matthew/8/26"] = { words: "Why are ye fearful, O ye of little faith?" };
RED["matthew/8/32"] = { words: "Go." };

// Matthew 9. The words Jesus spoke, in the order they come.
RED["matthew/9/2"] = { words: "Son, be of good cheer; thy sins be forgiven thee." };
RED["matthew/9/4"] = { words: "Wherefore think ye evil in your hearts?" };
RED["matthew/9/5"] = "all";
// Verse 6 has two red parts; the words in parentheses are the narrator's and stay black.
RED["matthew/9/6"] = { parts: ["But that ye may know that the Son of man hath power on earth to forgive sins,", "Arise, take up thy bed, and go unto thine house."] };
RED["matthew/9/9"] = { words: "Follow me." };
RED["matthew/9/12"] = { words: "They that be whole need not a physician, but they that are sick." };
RED["matthew/9/13"] = "all";
RED["matthew/9/15"] = { words: "Can the children of the bridechamber mourn, as long as the bridegroom is with them? but the days will come, when the bridegroom shall be taken from them, and then shall they fast." };
RED["matthew/9/16"] = "all";
RED["matthew/9/17"] = "all";
RED["matthew/9/22"] = { words: "Daughter, be of good comfort; thy faith hath made thee whole." };
RED["matthew/9/24"] = { words: "Give place: for the maid is not dead, but sleepeth." };
RED["matthew/9/28"] = { words: "Believe ye that I am able to do this?" };
RED["matthew/9/29"] = { words: "According to your faith be it unto you." };
RED["matthew/9/30"] = { words: "See that no man know it." };
RED["matthew/9/37"] = { words: "The harvest truly is plenteous, but the labourers are few;" };
RED["matthew/9/38"] = "all";

// Matthew 10. Verse 5 begins with the narrator; verses 6 through 42 are all the words of Jesus.
RED["matthew/10/5"] = { words: "Go not into the way of the Gentiles, and into any city of the Samaritans enter ye not:" };
for (let v = 6; v <= 42; v++) RED[`matthew/10/${v}`] = "all";

// Matthew 11. Verses 1-3 and 20 are the narrator's and stay black.
RED["matthew/11/4"] = { words: "Go and shew John again those things which ye do hear and see:" };
for (let v = 5; v <= 6; v++) RED[`matthew/11/${v}`] = "all";
RED["matthew/11/7"] = { words: "What went ye out into the wilderness to see? A reed shaken with the wind?" };
for (let v = 8; v <= 19; v++) RED[`matthew/11/${v}`] = "all";
for (let v = 21; v <= 24; v++) RED[`matthew/11/${v}`] = "all";
RED["matthew/11/25"] = { words: "I thank thee, O Father, Lord of heaven and earth, because thou hast hid these things from the wise and prudent, and hast revealed them unto babes." };
for (let v = 26; v <= 30; v++) RED[`matthew/11/${v}`] = "all";

// Matthew 12. The words Jesus spoke, in the order they come.
RED["matthew/12/3"] = { words: "Have ye not read what David did, when he was an hungred, and they that were with him;" };
for (let v = 4; v <= 8; v++) RED[`matthew/12/${v}`] = "all";
RED["matthew/12/11"] = { words: "What man shall there be among you, that shall have one sheep, and if it fall into a pit on the sabbath day, will he not lay hold on it, and lift it out?" };
RED["matthew/12/12"] = "all";
RED["matthew/12/13"] = { words: "Stretch forth thine hand." };
RED["matthew/12/25"] = { words: "Every kingdom divided against itself is brought to desolation; and every city or house divided against itself shall not stand:" };
for (let v = 26; v <= 37; v++) RED[`matthew/12/${v}`] = "all";
RED["matthew/12/39"] = { words: "An evil and adulterous generation seeketh after a sign; and there shall no sign be given to it, but the sign of the prophet Jonas:" };
for (let v = 40; v <= 45; v++) RED[`matthew/12/${v}`] = "all";
RED["matthew/12/48"] = { words: "Who is my mother? and who are my brethren?" };
RED["matthew/12/49"] = { words: "Behold my mother and my brethren!" };
RED["matthew/12/50"] = "all";

// Matthew 13. The words Jesus spoke, in the order they come.
RED["matthew/13/3"] = { words: "Behold, a sower went forth to sow;" };
for (let v = 4; v <= 9; v++) RED[`matthew/13/${v}`] = "all";
RED["matthew/13/11"] = { words: "Because it is given unto you to know the mysteries of the kingdom of heaven, but to them it is not given." };
for (let v = 12; v <= 23; v++) RED[`matthew/13/${v}`] = "all";
RED["matthew/13/24"] = { words: "The kingdom of heaven is likened unto a man which sowed good seed in his field:" };
for (let v = 25; v <= 30; v++) RED[`matthew/13/${v}`] = "all";
RED["matthew/13/31"] = { words: "The kingdom of heaven is like to a grain of mustard seed, which a man took, and sowed in his field:" };
RED["matthew/13/32"] = "all";
RED["matthew/13/33"] = { words: "The kingdom of heaven is like unto leaven, which a woman took, and hid in three measures of meal, till the whole was leavened." };
RED["matthew/13/37"] = { words: "He that soweth the good seed is the Son of man;" };
for (let v = 38; v <= 50; v++) RED[`matthew/13/${v}`] = "all";
RED["matthew/13/51"] = { words: "Have ye understood all these things?" };
RED["matthew/13/52"] = { words: "Therefore every scribe which is instructed unto the kingdom of heaven is like unto a man that is an householder, which bringeth forth out of his treasure things new and old." };
RED["matthew/13/57"] = { words: "A prophet is not without honour, save in his own country, and in his own house." };

// Matthew 14.
RED["matthew/14/16"] = { words: "They need not depart; give ye them to eat." };
RED["matthew/14/18"] = { words: "Bring them hither to me." };
RED["matthew/14/27"] = { words: "Be of good cheer; it is I; be not afraid." };
RED["matthew/14/29"] = { words: "Come." };
RED["matthew/14/31"] = { words: "O thou of little faith, wherefore didst thou doubt?" };

// Matthew 15.
RED["matthew/15/3"] = { words: "Why do ye also transgress the commandment of God by your tradition?" };
for (let v = 4; v <= 9; v++) RED[`matthew/15/${v}`] = "all";
RED["matthew/15/10"] = { words: "Hear, and understand:" };
RED["matthew/15/11"] = "all";
RED["matthew/15/13"] = { words: "Every plant, which my heavenly Father hath not planted, shall be rooted up." };
RED["matthew/15/14"] = "all";
RED["matthew/15/16"] = { words: "Are ye also yet without understanding?" };
for (let v = 17; v <= 20; v++) RED[`matthew/15/${v}`] = "all";
RED["matthew/15/24"] = { words: "I am not sent but unto the lost sheep of the house of Israel." };
RED["matthew/15/26"] = { words: "It is not meet to take the children's bread, and to cast it to dogs." };
RED["matthew/15/28"] = { words: "O woman, great is thy faith: be it unto thee even as thou wilt." };
RED["matthew/15/32"] = { words: "I have compassion on the multitude, because they continue with me now three days, and have nothing to eat: and I will not send them away fasting, lest they faint in the way." };
RED["matthew/15/34"] = { words: "How many loaves have ye?" };

// Matthew 16.
RED["matthew/16/2"] = { words: "When it is evening, ye say, It will be fair weather: for the sky is red." };
RED["matthew/16/3"] = "all";
RED["matthew/16/4"] = { words: "A wicked and adulterous generation seeketh after a sign; and there shall no sign be given unto it, but the sign of the prophet Jonas." };
RED["matthew/16/6"] = { words: "Take heed and beware of the leaven of the Pharisees and of the Sadducees." };
RED["matthew/16/8"] = { words: "O ye of little faith, why reason ye among yourselves, because ye have brought no bread?" };
for (let v = 9; v <= 11; v++) RED[`matthew/16/${v}`] = "all";
RED["matthew/16/13"] = { words: "Whom do men say that I the Son of man am?" };
RED["matthew/16/15"] = { words: "But whom say ye that I am?" };
RED["matthew/16/17"] = { words: "Blessed art thou, Simon Bar-jona: for flesh and blood hath not revealed it unto thee, but my Father which is in heaven." };
for (let v = 18; v <= 19; v++) RED[`matthew/16/${v}`] = "all";
RED["matthew/16/23"] = { words: "Get thee behind me, Satan: thou art an offence unto me: for thou savourest not the things that be of God, but those that be of men." };
RED["matthew/16/24"] = { words: "If any man will come after me, let him deny himself, and take up his cross, and follow me." };
for (let v = 25; v <= 28; v++) RED[`matthew/16/${v}`] = "all";

// Matthew 17.
RED["matthew/17/7"] = { words: "Arise, and be not afraid." };
RED["matthew/17/9"] = { words: "Tell the vision to no man, until the Son of man be risen again from the dead." };
RED["matthew/17/11"] = { words: "Elias truly shall first come, and restore all things." };
RED["matthew/17/12"] = "all";
RED["matthew/17/17"] = { words: "O faithless and perverse generation, how long shall I be with you? how long shall I suffer you? bring him hither to me." };
RED["matthew/17/20"] = { words: "Because of your unbelief: for verily I say unto you, If ye have faith as a grain of mustard seed, ye shall say unto this mountain, Remove hence to yonder place; and it shall remove; and nothing shall be impossible unto you." };
RED["matthew/17/21"] = "all";
RED["matthew/17/22"] = { words: "The Son of man shall be betrayed into the hands of men:" };
RED["matthew/17/23"] = { words: "And they shall kill him, and the third day he shall be raised again." };
RED["matthew/17/25"] = { words: "What thinkest thou, Simon? of whom do the kings of the earth take custom or tribute? of their own children, or of strangers?" };
RED["matthew/17/26"] = { words: "Then are the children free." };
RED["matthew/17/27"] = "all";

// Matthew 18.
RED["matthew/18/3"] = { words: "Verily I say unto you, Except ye be converted, and become as little children, ye shall not enter into the kingdom of heaven." };
for (let v = 4; v <= 20; v++) RED[`matthew/18/${v}`] = "all";
RED["matthew/18/22"] = { words: "I say not unto thee, Until seven times: but, Until seventy times seven." };
for (let v = 23; v <= 35; v++) RED[`matthew/18/${v}`] = "all";

// Matthew 19.
RED["matthew/19/4"] = { words: "Have ye not read, that he which made them at the beginning made them male and female," };
for (let v = 5; v <= 6; v++) RED[`matthew/19/${v}`] = "all";
RED["matthew/19/8"] = { words: "Moses because of the hardness of your hearts suffered you to put away your wives: but from the beginning it was not so." };
RED["matthew/19/9"] = "all";
RED["matthew/19/11"] = { words: "All men cannot receive this saying, save they to whom it is given." };
RED["matthew/19/12"] = "all";
RED["matthew/19/14"] = { words: "Suffer little children, and forbid them not, to come unto me: for of such is the kingdom of heaven." };
RED["matthew/19/17"] = { words: "Why callest thou me good? there is none good but one, that is, God: but if thou wilt enter into life, keep the commandments." };
RED["matthew/19/18"] = { words: "Thou shalt do no murder, Thou shalt not commit adultery, Thou shalt not steal, Thou shalt not bear false witness," };
RED["matthew/19/19"] = "all";
RED["matthew/19/21"] = { words: "If thou wilt be perfect, go and sell that thou hast, and give to the poor, and thou shalt have treasure in heaven: and come and follow me." };
RED["matthew/19/23"] = { words: "Verily I say unto you, That a rich man shall hardly enter into the kingdom of heaven." };
RED["matthew/19/24"] = "all";
RED["matthew/19/26"] = { words: "With men this is impossible; but with God all things are possible." };
RED["matthew/19/28"] = { words: "Verily I say unto you, That ye which have followed me, in the regeneration when the Son of man shall sit in the throne of his glory, ye also shall sit upon twelve thrones, judging the twelve tribes of Israel." };
for (let v = 29; v <= 30; v++) RED[`matthew/19/${v}`] = "all";

// Matthew 20.
for (let v = 1; v <= 16; v++) RED[`matthew/20/${v}`] = "all";
for (let v = 18; v <= 19; v++) RED[`matthew/20/${v}`] = "all";
RED["matthew/20/21"] = { words: "What wilt thou?" };
RED["matthew/20/22"] = { words: "Ye know not what ye ask. Are ye able to drink of the cup that I shall drink of, and to be baptized with the baptism that I am baptized with?" };
RED["matthew/20/23"] = { words: "Ye shall drink indeed of my cup, and be baptized with the baptism that I am baptized with: but to sit on my right hand, and on my left, is not mine to give, but it shall be given to them for whom it is prepared of my Father." };
RED["matthew/20/25"] = { words: "Ye know that the princes of the Gentiles exercise dominion over them, and they that are great exercise authority upon them." };
for (let v = 26; v <= 28; v++) RED[`matthew/20/${v}`] = "all";
RED["matthew/20/32"] = { words: "What will ye that I shall do unto you?" };

// Matthew 21. Verse 31 has two red parts; the narrator's "They say unto him, The first. Jesus saith unto them," between them stays black.
RED["matthew/21/2"] = { words: "Go into the village over against you, and straightway ye shall find an ass tied, and a colt with her: loose them, and bring them unto me." };
RED["matthew/21/3"] = "all";
RED["matthew/21/13"] = { words: "It is written, My house shall be called the house of prayer; but ye have made it a den of thieves." };
RED["matthew/21/16"] = { words: "Yea; have ye never read, Out of the mouth of babes and sucklings thou hast perfected praise?" };
RED["matthew/21/19"] = { words: "Let no fruit grow on thee henceforward for ever." };
RED["matthew/21/21"] = { words: "Verily I say unto you, If ye have faith, and doubt not, ye shall not only do this which is done to the fig tree, but also if ye shall say unto this mountain, Be thou removed, and be thou cast into the sea; it shall be done." };
RED["matthew/21/22"] = "all";
RED["matthew/21/24"] = { words: "I also will ask you one thing, which if ye tell me, I in like wise will tell you by what authority I do these things." };
RED["matthew/21/25"] = { words: "The baptism of John, whence was it? from heaven, or of men?" };
RED["matthew/21/27"] = { words: "Neither tell I you by what authority I do these things." };
for (let v = 28; v <= 30; v++) RED[`matthew/21/${v}`] = "all";
RED["matthew/21/31"] = { parts: ["Whether of them twain did the will of his father?", "Verily I say unto you, That the publicans and the harlots go into the kingdom of God before you."] };
for (let v = 32; v <= 40; v++) RED[`matthew/21/${v}`] = "all";
RED["matthew/21/42"] = { words: "Did ye never read in the scriptures, The stone which the builders rejected, the same is become the head of the corner: this is the Lord's doing, and it is marvellous in our eyes?" };
for (let v = 43; v <= 44; v++) RED[`matthew/21/${v}`] = "all";

// Matthew 22.
for (let v = 2; v <= 14; v++) RED[`matthew/22/${v}`] = "all";
RED["matthew/22/18"] = { words: "Why tempt ye me, ye hypocrites?" };
RED["matthew/22/19"] = { words: "Shew me the tribute money." };
RED["matthew/22/20"] = { words: "Whose is this image and superscription?" };
RED["matthew/22/21"] = { words: "Render therefore unto Cæsar the things which are Cæsar's; and unto God the things that are God's." };
RED["matthew/22/29"] = { words: "Ye do err, not knowing the scriptures, nor the power of God." };
for (let v = 30; v <= 32; v++) RED[`matthew/22/${v}`] = "all";
RED["matthew/22/37"] = { words: "Thou shalt love the Lord thy God with all thy heart, and with all thy soul, and with all thy mind." };
for (let v = 38; v <= 40; v++) RED[`matthew/22/${v}`] = "all";
RED["matthew/22/42"] = { words: "What think ye of Christ? whose son is he?" };
RED["matthew/22/43"] = { words: "How then doth David in spirit call him Lord, saying," };
for (let v = 44; v <= 45; v++) RED[`matthew/22/${v}`] = "all";

// Matthew 23.
RED["matthew/23/2"] = { words: "The scribes and the Pharisees sit in Moses' seat:" };
for (let v = 3; v <= 39; v++) RED[`matthew/23/${v}`] = "all";

// Matthew 24.
RED["matthew/24/2"] = { words: "See ye not all these things? verily I say unto you, There shall not be left here one stone upon another, that shall not be thrown down." };
RED["matthew/24/4"] = { words: "Take heed that no man deceive you." };
for (let v = 5; v <= 51; v++) RED[`matthew/24/${v}`] = "all";

// Matthew 25. The whole chapter.
for (let v = 1; v <= 46; v++) RED[`matthew/25/${v}`] = "all";

// Matthew 26.
RED["matthew/26/2"] = "all";
RED["matthew/26/10"] = { words: "Why trouble ye the woman? for she hath wrought a good work upon me." };
for (let v = 11; v <= 13; v++) RED[`matthew/26/${v}`] = "all";
RED["matthew/26/18"] = { words: "Go into the city to such a man, and say unto him, The Master saith, My time is at hand; I will keep the passover at thy house with my disciples." };
RED["matthew/26/21"] = { words: "Verily I say unto you, that one of you shall betray me." };
RED["matthew/26/23"] = { words: "He that dippeth his hand with me in the dish, the same shall betray me." };
RED["matthew/26/24"] = "all";
RED["matthew/26/25"] = { words: "Thou hast said." };
RED["matthew/26/26"] = { words: "Take, eat; this is my body." };
RED["matthew/26/27"] = { words: "Drink ye all of it;" };
for (let v = 28; v <= 29; v++) RED[`matthew/26/${v}`] = "all";
RED["matthew/26/31"] = { words: "All ye shall be offended because of me this night: for it is written, I will smite the shepherd, and the sheep of the flock shall be scattered abroad." };
RED["matthew/26/32"] = "all";
RED["matthew/26/34"] = { words: "Verily I say unto thee, That this night, before the cock crow, thou shalt deny me thrice." };
RED["matthew/26/36"] = { words: "Sit ye here, while I go and pray yonder." };
RED["matthew/26/38"] = { words: "My soul is exceeding sorrowful, even unto death: tarry ye here, and watch with me." };
RED["matthew/26/39"] = { words: "O my Father, if it be possible, let this cup pass from me: nevertheless not as I will, but as thou wilt." };
RED["matthew/26/40"] = { words: "What, could ye not watch with me one hour?" };
RED["matthew/26/41"] = "all";
RED["matthew/26/42"] = { words: "O my Father, if this cup may not pass away from me, except I drink it, thy will be done." };
RED["matthew/26/45"] = { words: "Sleep on now, and take your rest: behold, the hour is at hand, and the Son of man is betrayed into the hands of sinners." };
RED["matthew/26/46"] = "all";
RED["matthew/26/50"] = { words: "Friend, wherefore art thou come?" };
RED["matthew/26/52"] = { words: "Put up again thy sword into his place: for all they that take the sword shall perish with the sword." };
for (let v = 53; v <= 54; v++) RED[`matthew/26/${v}`] = "all";
RED["matthew/26/55"] = { words: "Are ye come out as against a thief with swords and staves for to take me? I sat daily with you teaching in the temple, and ye laid no hold on me." };
RED["matthew/26/56"] = { words: "But all this was done, that the scriptures of the prophets might be fulfilled." };
RED["matthew/26/64"] = { words: "Thou hast said: nevertheless I say unto you, Hereafter shall ye see the Son of man sitting on the right hand of power, and coming in the clouds of heaven." };

// Matthew 27. Verse 46 has two red parts; "that is to say," between them is the narrator's and stays black.
RED["matthew/27/11"] = { words: "Thou sayest." };
RED["matthew/27/46"] = { parts: ["Eli, Eli, lama sabachthani?", "My God, my God, why hast thou forsaken me?"] };
RED["matthew/27/63"] = { words: "After three days I will rise again." };

// Matthew 28.
RED["matthew/28/10"] = { words: "Be not afraid: go tell my brethren that they go into Galilee, and there shall they see me." };
RED["matthew/28/18"] = { words: "All power is given unto me in heaven and in earth." };
RED["matthew/28/19"] = "all";
RED["matthew/28/20"] = { words: "Teaching them to observe all things whatsoever I have commanded you: and, lo, I am with you alway, even unto the end of the world." };

// John 1.
RED["john/1/38"] = { words: "What seek ye?" };
RED["john/1/39"] = { words: "Come and see." };
RED["john/1/42"] = { words: "Thou art Simon the son of Jona: thou shalt be called Cephas, which is by interpretation, A stone." };
RED["john/1/43"] = { words: "Follow me." };
RED["john/1/47"] = { words: "Behold an Israelite indeed, in whom is no guile!" };
RED["john/1/48"] = { words: "Before that Philip called thee, when thou wast under the fig tree, I saw thee." };
RED["john/1/50"] = { words: "Because I said unto thee, I saw thee under the fig tree, believest thou? thou shalt see greater things than these." };
RED["john/1/51"] = { words: "Verily, verily, I say unto you, Hereafter ye shall see heaven open, and the angels of God ascending and descending upon the Son of man." };

// John 2.
RED["john/2/4"] = { words: "Woman, what have I to do with thee? mine hour is not yet come." };
RED["john/2/7"] = { words: "Fill the waterpots with water." };
RED["john/2/8"] = { words: "Draw out now, and bear unto the governor of the feast." };
RED["john/2/16"] = { words: "Take these things hence; make not my Father's house an house of merchandise." };
RED["john/2/19"] = { words: "Destroy this temple, and in three days I will raise it up." };

// John 3. Pastor Eric decided verses 11 through 21 are all red (including the verses 16 to 21 he had been checking).
RED["john/3/3"] = { words: "Verily, verily, I say unto thee, Except a man be born again, he cannot see the kingdom of God." };
RED["john/3/5"] = { words: "Verily, verily, I say unto thee, Except a man be born of water and of the Spirit, he cannot enter into the kingdom of God." };
for (let v = 6; v <= 8; v++) RED[`john/3/${v}`] = "all";
RED["john/3/10"] = { words: "Art thou a master of Israel, and knowest not these things?" };
for (let v = 11; v <= 21; v++) RED[`john/3/${v}`] = "all";

// John 4.
RED["john/4/7"] = { words: "Give me to drink." };
RED["john/4/10"] = { words: "If thou knewest the gift of God, and who it is that saith to thee, Give me to drink; thou wouldest have asked of him, and he would have given thee living water." };
RED["john/4/13"] = { words: "Whosoever drinketh of this water shall thirst again:" };
RED["john/4/14"] = "all";
RED["john/4/16"] = { words: "Go, call thy husband, and come hither." };
RED["john/4/17"] = { words: "Thou hast well said, I have no husband:" };
RED["john/4/18"] = "all";
RED["john/4/21"] = { words: "Woman, believe me, the hour cometh, when ye shall neither in this mountain, nor yet at Jerusalem, worship the Father." };
for (let v = 22; v <= 24; v++) RED[`john/4/${v}`] = "all";
RED["john/4/26"] = { words: "I that speak unto thee am he." };
RED["john/4/32"] = { words: "I have meat to eat that ye know not of." };
RED["john/4/34"] = { words: "My meat is to do the will of him that sent me, and to finish his work." };
for (let v = 35; v <= 38; v++) RED[`john/4/${v}`] = "all";
RED["john/4/48"] = { words: "Except ye see signs and wonders, ye will not believe." };
RED["john/4/50"] = { words: "Go thy way; thy son liveth." };
RED["john/4/53"] = { words: "Thy son liveth" };

// John 5.
RED["john/5/6"] = { words: "Wilt thou be made whole?" };
RED["john/5/8"] = { words: "Rise, take up thy bed, and walk." };
RED["john/5/11"] = { words: "Take up thy bed, and walk." };
RED["john/5/12"] = { words: "Take up thy bed, and walk?" };
RED["john/5/14"] = { words: "Behold, thou art made whole: sin no more, lest a worse thing come unto thee." };
RED["john/5/17"] = { words: "My Father worketh hitherto, and I work." };
RED["john/5/19"] = { words: "Verily, verily, I say unto you, The Son can do nothing of himself, but what he seeth the Father do: for what things soever he doeth, these also doeth the Son likewise." };
for (let v = 20; v <= 47; v++) RED[`john/5/${v}`] = "all";

// John 6.
RED["john/6/5"] = { words: "Whence shall we buy bread, that these may eat?" };
RED["john/6/10"] = { words: "Make the men sit down." };
RED["john/6/12"] = { words: "Gather up the fragments that remain, that nothing be lost." };
RED["john/6/20"] = { words: "It is I; be not afraid." };
RED["john/6/26"] = { words: "Verily, verily, I say unto you, Ye seek me, not because ye saw the miracles, but because ye did eat of the loaves, and were filled." };
RED["john/6/27"] = "all";
RED["john/6/29"] = { words: "This is the work of God, that ye believe on him whom he hath sent." };
RED["john/6/32"] = { words: "Verily, verily, I say unto you, Moses gave you not that bread from heaven; but my Father giveth you the true bread from heaven." };
RED["john/6/33"] = "all";
RED["john/6/35"] = { words: "I am the bread of life: he that cometh to me shall never hunger; and he that believeth on me shall never thirst." };
for (let v = 36; v <= 40; v++) RED[`john/6/${v}`] = "all";
RED["john/6/41"] = { words: "I am the bread which came down from heaven." };
RED["john/6/42"] = { words: "I came down from heaven" };
RED["john/6/43"] = { words: "Murmur not among yourselves." };
for (let v = 44; v <= 51; v++) RED[`john/6/${v}`] = "all";
RED["john/6/53"] = { words: "Verily, verily, I say unto you, Except ye eat the flesh of the Son of man, and drink his blood, ye have no life in you." };
for (let v = 54; v <= 58; v++) RED[`john/6/${v}`] = "all";
RED["john/6/61"] = { words: "Doth this offend you?" };
RED["john/6/62"] = "all";
RED["john/6/63"] = "all";
RED["john/6/64"] = { words: "But there are some of you that believe not." };
RED["john/6/65"] = { words: "Therefore said I unto you, that no man can come unto me, except it were given unto him of my Father." };
RED["john/6/67"] = { words: "Will ye also go away?" };
RED["john/6/70"] = { words: "Have not I chosen you twelve, and one of you is a devil?" };

// John 7.
RED["john/7/6"] = { words: "My time is not yet come: but your time is alway ready." };
for (let v = 7; v <= 8; v++) RED[`john/7/${v}`] = "all";
RED["john/7/16"] = { words: "My doctrine is not mine, but his that sent me." };
for (let v = 17; v <= 19; v++) RED[`john/7/${v}`] = "all";
RED["john/7/21"] = { words: "I have done one work, and ye all marvel." };
for (let v = 22; v <= 24; v++) RED[`john/7/${v}`] = "all";
RED["john/7/28"] = { words: "Ye both know me, and ye know whence I am: and I am not come of myself, but he that sent me is true, whom ye know not." };
RED["john/7/29"] = "all";
RED["john/7/33"] = { words: "Yet a little while am I with you, and then I go unto him that sent me." };
RED["john/7/34"] = "all";
RED["john/7/36"] = { words: "Ye shall seek me, and shall not find me: and where I am, thither ye cannot come?" };
RED["john/7/37"] = { words: "If any man thirst, let him come unto me, and drink." };
RED["john/7/38"] = "all";

/** Like splitRed, but returns the verse as a list of pieces, each marked red or black. Handles verses with two or more red parts. Returns null when the verse has no red. */
export function redSegments(key: string, text: string): { text: string; red: boolean }[] | null {
  const rule = RED[key];
  if (rule && typeof rule === "object" && "parts" in rule) {
    const out: { text: string; red: boolean }[] = [];
    let pos = 0;
    for (const part of rule.parts) {
      const at = text.indexOf(part, pos);
      if (at < 0) return null;
      if (at > pos) out.push({ text: text.slice(pos, at), red: false });
      out.push({ text: part, red: true });
      pos = at + part.length;
    }
    if (pos < text.length) out.push({ text: text.slice(pos), red: false });
    return out;
  }
  const s = splitRed(key, text);
  if (!s) return null;
  return [
    { text: s.before, red: false },
    { text: s.red, red: true },
    { text: s.after, red: false },
  ].filter((p) => p.text);
}

/** Splits a verse into the black words before, the red words, and the black words after. Returns null when the verse has no red. */
export function splitRed(key: string, text: string): { before: string; red: string; after: string } | null {
  const rule = RED[key];
  if (!rule) return null;
  if (rule === "all") return { before: "", red: text, after: "" };
  if (typeof rule === "string") {
    const at = text.indexOf(rule);
    if (at < 0) return null;
    const cut = at + rule.length;
    return { before: text.slice(0, cut), red: text.slice(cut), after: "" };
  }
  if ("parts" in rule) return null;
  if ("words" in rule) {
    const at = text.indexOf(rule.words);
    if (at < 0) return null;
    return { before: text.slice(0, at), red: rule.words, after: text.slice(at + rule.words.length) };
  }
  const start = text.indexOf(rule.after);
  if (start < 0) return null;
  const from = start + rule.after.length;
  const end = text.indexOf(rule.until, from);
  if (end < 0) return null;
  return { before: text.slice(0, from), red: text.slice(from, end), after: text.slice(end) };
}

/** True when any verse of this chapter has red words in it. */
export function chapterHasRed(book: string, chapter: number): boolean {
  const prefix = `${book}/${chapter}/`;
  return Object.keys(RED).some((k) => k.startsWith(prefix));
}
