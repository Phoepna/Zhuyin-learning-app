import type { ZhuyinCombination } from '@/types/zhuyin';

/**
 * Common Zhuyin syllable combinations
 * These are the most frequently used syllables in Mandarin Chinese
 * Total: ~100 combinations (expandable)
 */

export const COMMON_COMBINATIONS: ZhuyinCombination[] = [
  // B combinations
  { id: 'comb_ba1', initial: 'ㄅ', final: 'ㄚ', tone: 1, syllable: 'ㄅㄚ', pinyin: 'bā', exampleWords: ['八 (eight)'] },
  { id: 'comb_ba4', initial: 'ㄅ', final: 'ㄚ', tone: 4, syllable: 'ㄅㄚˋ', pinyin: 'bà', exampleWords: ['爸爸 (father)'] },
  { id: 'comb_bai2', initial: 'ㄅ', final: 'ㄞ', tone: 2, syllable: 'ㄅㄞˊ', pinyin: 'bái', exampleWords: ['白 (white)'] },
  { id: 'comb_ban4', initial: 'ㄅ', final: 'ㄢ', tone: 4, syllable: 'ㄅㄢˋ', pinyin: 'bàn', exampleWords: ['半 (half)'] },
  { id: 'comb_bei3', initial: 'ㄅ', final: 'ㄟ', tone: 3, syllable: 'ㄅㄟˇ', pinyin: 'běi', exampleWords: ['北 (north)'] },
  { id: 'comb_ben3', initial: 'ㄅ', final: 'ㄣ', tone: 3, syllable: 'ㄅㄣˇ', pinyin: 'běn', exampleWords: ['本 (book)'] },
  { id: 'comb_bi3', initial: 'ㄅ', medial: 'ㄧ', tone: 3, syllable: 'ㄅㄧˇ', pinyin: 'bǐ', exampleWords: ['筆 (pen)'] },
  { id: 'comb_bie2', initial: 'ㄅ', medial: 'ㄧ', final: 'ㄝ', tone: 2, syllable: 'ㄅㄧㄝˊ', pinyin: 'bié', exampleWords: ['別 (don\'t)'] },
  { id: 'comb_bu4', initial: 'ㄅ', medial: 'ㄨ', tone: 4, syllable: 'ㄅㄨˋ', pinyin: 'bù', exampleWords: ['不 (not)'] },

  // P combinations
  { id: 'comb_pa4', initial: 'ㄆ', final: 'ㄚ', tone: 4, syllable: 'ㄆㄚˋ', pinyin: 'pà', exampleWords: ['怕 (fear)'] },
  { id: 'comb_pao3', initial: 'ㄆ', final: 'ㄠ', tone: 3, syllable: 'ㄆㄠˇ', pinyin: 'pǎo', exampleWords: ['跑 (run)'] },
  { id: 'comb_peng2', initial: 'ㄆ', final: 'ㄥ', tone: 2, syllable: 'ㄆㄥˊ', pinyin: 'péng', exampleWords: ['朋友 (friend)'] },
  { id: 'comb_pi2', initial: 'ㄆ', medial: 'ㄧ', tone: 2, syllable: 'ㄆㄧˊ', pinyin: 'pí', exampleWords: ['皮 (skin)'] },

  // M combinations
  { id: 'comb_ma1', initial: 'ㄇ', final: 'ㄚ', tone: 1, syllable: 'ㄇㄚ', pinyin: 'mā', exampleWords: ['媽媽 (mother)'] },
  { id: 'comb_ma5', initial: 'ㄇ', final: 'ㄚ', tone: 5, syllable: 'ㄇㄚ˙', pinyin: 'ma', exampleWords: ['嗎 (question particle)'] },
  { id: 'comb_mai3', initial: 'ㄇ', final: 'ㄞ', tone: 3, syllable: 'ㄇㄞˇ', pinyin: 'mǎi', exampleWords: ['買 (buy)'] },
  { id: 'comb_me5', initial: 'ㄇ', final: 'ㄜ', tone: 5, syllable: 'ㄇㄜ˙', pinyin: 'me', exampleWords: ['什麼 (what)'] },
  { id: 'comb_mei2', initial: 'ㄇ', final: 'ㄟ', tone: 2, syllable: 'ㄇㄟˊ', pinyin: 'méi', exampleWords: ['沒有 (don\'t have)'] },
  { id: 'comb_men2', initial: 'ㄇ', final: 'ㄣ', tone: 2, syllable: 'ㄇㄣˊ', pinyin: 'mén', exampleWords: ['門 (door)'] },
  { id: 'comb_mi3', initial: 'ㄇ', medial: 'ㄧ', tone: 3, syllable: 'ㄇㄧˇ', pinyin: 'mǐ', exampleWords: ['米 (rice)'] },
  { id: 'comb_ming2', initial: 'ㄇ', medial: 'ㄧ', final: 'ㄥ', tone: 2, syllable: 'ㄇㄧㄥˊ', pinyin: 'míng', exampleWords: ['名字 (name)'] },

  // F combinations
  { id: 'comb_fa1', initial: 'ㄈ', final: 'ㄚ', tone: 1, syllable: 'ㄈㄚ', pinyin: 'fā', exampleWords: ['發 (send)'] },
  { id: 'comb_fan4', initial: 'ㄈ', final: 'ㄢ', tone: 4, syllable: 'ㄈㄢˋ', pinyin: 'fàn', exampleWords: ['飯 (meal)'] },
  { id: 'comb_fei1', initial: 'ㄈ', final: 'ㄟ', tone: 1, syllable: 'ㄈㄟ', pinyin: 'fēi', exampleWords: ['飛 (fly)'] },

  // D combinations
  { id: 'comb_da4', initial: 'ㄉ', final: 'ㄚ', tone: 4, syllable: 'ㄉㄚˋ', pinyin: 'dà', exampleWords: ['大 (big)'] },
  { id: 'comb_dao4', initial: 'ㄉ', final: 'ㄠ', tone: 4, syllable: 'ㄉㄠˋ', pinyin: 'dào', exampleWords: ['到 (arrive)'] },
  { id: 'comb_de5', initial: 'ㄉ', final: 'ㄜ', tone: 5, syllable: 'ㄉㄜ˙', pinyin: 'de', exampleWords: ['的 (particle)'] },
  { id: 'comb_dian4', initial: 'ㄉ', medial: 'ㄧ', final: 'ㄢ', tone: 4, syllable: 'ㄉㄧㄢˋ', pinyin: 'diàn', exampleWords: ['電 (electricity)'] },
  { id: 'comb_dong1', initial: 'ㄉ', medial: 'ㄨ', final: 'ㄥ', tone: 1, syllable: 'ㄉㄨㄥ', pinyin: 'dōng', exampleWords: ['東 (east)'] },
  { id: 'comb_dou1', initial: 'ㄉ', medial: 'ㄨ', final: 'ㄡ', tone: 1, syllable: 'ㄉㄡ', pinyin: 'dōu', exampleWords: ['都 (all)'] },
  { id: 'comb_duo1', initial: 'ㄉ', medial: 'ㄨ', final: 'ㄛ', tone: 1, syllable: 'ㄉㄨㄛ', pinyin: 'duō', exampleWords: ['多 (many)'] },

  // T combinations
  { id: 'comb_ta1', initial: 'ㄊ', final: 'ㄚ', tone: 1, syllable: 'ㄊㄚ', pinyin: 'tā', exampleWords: ['他 (he)'] },
  { id: 'comb_tai4', initial: 'ㄊ', final: 'ㄞ', tone: 4, syllable: 'ㄊㄞˋ', pinyin: 'tài', exampleWords: ['太 (too)'] },
  { id: 'comb_tian1', initial: 'ㄊ', medial: 'ㄧ', final: 'ㄢ', tone: 1, syllable: 'ㄊㄧㄢ', pinyin: 'tiān', exampleWords: ['天 (sky)'] },
  { id: 'comb_ting1', initial: 'ㄊ', medial: 'ㄧ', final: 'ㄥ', tone: 1, syllable: 'ㄊㄧㄥ', pinyin: 'tīng', exampleWords: ['聽 (listen)'] },
  { id: 'comb_tou2', initial: 'ㄊ', medial: 'ㄨ', final: 'ㄡ', tone: 2, syllable: 'ㄊㄡˊ', pinyin: 'tóu', exampleWords: ['頭 (head)'] },

  // N combinations
  { id: 'comb_na4', initial: 'ㄋ', final: 'ㄚ', tone: 4, syllable: 'ㄋㄚˋ', pinyin: 'nà', exampleWords: ['那 (that)'] },
  { id: 'comb_nai3', initial: 'ㄋ', final: 'ㄞ', tone: 3, syllable: 'ㄋㄞˇ', pinyin: 'nǎi', exampleWords: ['奶 (milk)'] },
  { id: 'comb_nan2', initial: 'ㄋ', final: 'ㄢ', tone: 2, syllable: 'ㄋㄢˊ', pinyin: 'nán', exampleWords: ['男 (male)'] },
  { id: 'comb_ne5', initial: 'ㄋ', final: 'ㄜ', tone: 5, syllable: 'ㄋㄜ˙', pinyin: 'ne', exampleWords: ['呢 (particle)'] },
  { id: 'comb_ni3', initial: 'ㄋ', medial: 'ㄧ', tone: 3, syllable: 'ㄋㄧˇ', pinyin: 'nǐ', exampleWords: ['你 (you)'] },
  { id: 'comb_nian2', initial: 'ㄋ', medial: 'ㄧ', final: 'ㄢ', tone: 2, syllable: 'ㄋㄧㄢˊ', pinyin: 'nián', exampleWords: ['年 (year)'] },

  // L combinations
  { id: 'comb_lai2', initial: 'ㄌ', final: 'ㄞ', tone: 2, syllable: 'ㄌㄞˊ', pinyin: 'lái', exampleWords: ['來 (come)'] },
  { id: 'comb_le5', initial: 'ㄌ', final: 'ㄜ', tone: 5, syllable: 'ㄌㄜ˙', pinyin: 'le', exampleWords: ['了 (particle)'] },
  { id: 'comb_leng3', initial: 'ㄌ', final: 'ㄥ', tone: 3, syllable: 'ㄌㄥˇ', pinyin: 'lěng', exampleWords: ['冷 (cold)'] },
  { id: 'comb_li3', initial: 'ㄌ', medial: 'ㄧ', tone: 3, syllable: 'ㄌㄧˇ', pinyin: 'lǐ', exampleWords: ['裡 (inside)'] },
  { id: 'comb_liang3', initial: 'ㄌ', medial: 'ㄧ', final: 'ㄤ', tone: 3, syllable: 'ㄌㄧㄤˇ', pinyin: 'liǎng', exampleWords: ['兩 (two)'] },

  // G combinations
  { id: 'comb_gao1', initial: 'ㄍ', final: 'ㄠ', tone: 1, syllable: 'ㄍㄠ', pinyin: 'gāo', exampleWords: ['高 (tall)'] },
  { id: 'comb_ge4', initial: 'ㄍ', final: 'ㄜ', tone: 4, syllable: 'ㄍㄜˋ', pinyin: 'gè', exampleWords: ['個 (individual)'] },
  { id: 'comb_gong1', initial: 'ㄍ', medial: 'ㄨ', final: 'ㄥ', tone: 1, syllable: 'ㄍㄨㄥ', pinyin: 'gōng', exampleWords: ['工作 (work)'] },
  { id: 'comb_guo2', initial: 'ㄍ', medial: 'ㄨ', final: 'ㄛ', tone: 2, syllable: 'ㄍㄨㄛˊ', pinyin: 'guó', exampleWords: ['國 (country)'] },

  // H combinations
  { id: 'comb_hai2', initial: 'ㄏ', final: 'ㄞ', tone: 2, syllable: 'ㄏㄞˊ', pinyin: 'hái', exampleWords: ['還 (still)'] },
  { id: 'comb_hao3', initial: 'ㄏ', final: 'ㄠ', tone: 3, syllable: 'ㄏㄠˇ', pinyin: 'hǎo', exampleWords: ['好 (good)'] },
  { id: 'comb_he2', initial: 'ㄏ', final: 'ㄜ', tone: 2, syllable: 'ㄏㄜˊ', pinyin: 'hé', exampleWords: ['和 (and)'] },
  { id: 'comb_hen3', initial: 'ㄏ', final: 'ㄣ', tone: 3, syllable: 'ㄏㄣˇ', pinyin: 'hěn', exampleWords: ['很 (very)'] },
  { id: 'comb_hou4', initial: 'ㄏ', medial: 'ㄨ', final: 'ㄡ', tone: 4, syllable: 'ㄏㄡˋ', pinyin: 'hòu', exampleWords: ['後 (after)'] },
  { id: 'comb_hua1', initial: 'ㄏ', medial: 'ㄨ', final: 'ㄚ', tone: 1, syllable: 'ㄏㄨㄚ', pinyin: 'huā', exampleWords: ['花 (flower)'] },
  { id: 'comb_hui4', initial: 'ㄏ', medial: 'ㄨ', final: 'ㄟ', tone: 4, syllable: 'ㄏㄨㄟˋ', pinyin: 'huì', exampleWords: ['會 (can)'] },

  // J combinations
  { id: 'comb_ji1', initial: 'ㄐ', medial: 'ㄧ', tone: 1, syllable: 'ㄐㄧ', pinyin: 'jī', exampleWords: ['雞 (chicken)'] },
  { id: 'comb_jia1', initial: 'ㄐ', medial: 'ㄧ', final: 'ㄚ', tone: 1, syllable: 'ㄐㄧㄚ', pinyin: 'jiā', exampleWords: ['家 (home)'] },
  { id: 'comb_jian4', initial: 'ㄐ', medial: 'ㄧ', final: 'ㄢ', tone: 4, syllable: 'ㄐㄧㄢˋ', pinyin: 'jiàn', exampleWords: ['見 (see)'] },
  { id: 'comb_jiao4', initial: 'ㄐ', medial: 'ㄧ', final: 'ㄠ', tone: 4, syllable: 'ㄐㄧㄠˋ', pinyin: 'jiào', exampleWords: ['叫 (call)'] },
  { id: 'comb_jie3', initial: 'ㄐ', medial: 'ㄧ', final: 'ㄝ', tone: 3, syllable: 'ㄐㄧㄝˇ', pinyin: 'jiě', exampleWords: ['姐姐 (sister)'] },
  { id: 'comb_jin1', initial: 'ㄐ', medial: 'ㄧ', final: 'ㄣ', tone: 1, syllable: 'ㄐㄧㄣ', pinyin: 'jīn', exampleWords: ['金 (gold)'] },
  { id: 'comb_jiu3', initial: 'ㄐ', medial: 'ㄧ', final: 'ㄡ', tone: 3, syllable: 'ㄐㄧㄡˇ', pinyin: 'jiǔ', exampleWords: ['九 (nine)'] },

  // Q combinations
  { id: 'comb_qi1', initial: 'ㄑ', medial: 'ㄧ', tone: 1, syllable: 'ㄑㄧ', pinyin: 'qī', exampleWords: ['七 (seven)'] },
  { id: 'comb_qian2', initial: 'ㄑ', medial: 'ㄧ', final: 'ㄢ', tone: 2, syllable: 'ㄑㄧㄢˊ', pinyin: 'qián', exampleWords: ['錢 (money)'] },
  { id: 'comb_qing3', initial: 'ㄑ', medial: 'ㄧ', final: 'ㄥ', tone: 3, syllable: 'ㄑㄧㄥˇ', pinyin: 'qǐng', exampleWords: ['請 (please)'] },
  { id: 'comb_qu4', initial: 'ㄑ', medial: 'ㄩ', tone: 4, syllable: 'ㄑㄩˋ', pinyin: 'qù', exampleWords: ['去 (go)'] },

  // X combinations
  { id: 'comb_xi1', initial: 'ㄒ', medial: 'ㄧ', tone: 1, syllable: 'ㄒㄧ', pinyin: 'xī', exampleWords: ['西 (west)'] },
  { id: 'comb_xia4', initial: 'ㄒ', medial: 'ㄧ', final: 'ㄚ', tone: 4, syllable: 'ㄒㄧㄚˋ', pinyin: 'xià', exampleWords: ['下 (down)'] },
  { id: 'comb_xian4', initial: 'ㄒ', medial: 'ㄧ', final: 'ㄢ', tone: 4, syllable: 'ㄒㄧㄢˋ', pinyin: 'xiàn', exampleWords: ['現在 (now)'] },
  { id: 'comb_xiao3', initial: 'ㄒ', medial: 'ㄧ', final: 'ㄠ', tone: 3, syllable: 'ㄒㄧㄠˇ', pinyin: 'xiǎo', exampleWords: ['小 (small)'] },
  { id: 'comb_xie3', initial: 'ㄒ', medial: 'ㄧ', final: 'ㄝ', tone: 3, syllable: 'ㄒㄧㄝˇ', pinyin: 'xiě', exampleWords: ['寫 (write)'] },
  { id: 'comb_xin1', initial: 'ㄒ', medial: 'ㄧ', final: 'ㄣ', tone: 1, syllable: 'ㄒㄧㄣ', pinyin: 'xīn', exampleWords: ['心 (heart)'] },
  { id: 'comb_xing1', initial: 'ㄒ', medial: 'ㄧ', final: 'ㄥ', tone: 1, syllable: 'ㄒㄧㄥ', pinyin: 'xīng', exampleWords: ['星 (star)'] },
  { id: 'comb_xue2', initial: 'ㄒ', medial: 'ㄩ', final: 'ㄝ', tone: 2, syllable: 'ㄒㄩㄝˊ', pinyin: 'xué', exampleWords: ['學 (study)'] },

  // ZH combinations
  { id: 'comb_zhan4', initial: 'ㄓ', final: 'ㄢ', tone: 4, syllable: 'ㄓㄢˋ', pinyin: 'zhàn', exampleWords: ['站 (stand)'] },
  { id: 'comb_zhang3', initial: 'ㄓ', final: 'ㄤ', tone: 3, syllable: 'ㄓㄤˇ', pinyin: 'zhǎng', exampleWords: ['長 (grow)'] },
  { id: 'comb_zhe4', initial: 'ㄓ', final: 'ㄜ', tone: 4, syllable: 'ㄓㄜˋ', pinyin: 'zhè', exampleWords: ['這 (this)'] },
  { id: 'comb_zhen1', initial: 'ㄓ', final: 'ㄣ', tone: 1, syllable: 'ㄓㄣ', pinyin: 'zhēn', exampleWords: ['真 (true)'] },
  { id: 'comb_zhong1', initial: 'ㄓ', medial: 'ㄨ', final: 'ㄥ', tone: 1, syllable: 'ㄓㄨㄥ', pinyin: 'zhōng', exampleWords: ['中 (middle)'] },
  { id: 'comb_zhu4', initial: 'ㄓ', medial: 'ㄨ', tone: 4, syllable: 'ㄓㄨˋ', pinyin: 'zhù', exampleWords: ['住 (live)'] },

  // CH combinations
  { id: 'comb_cha2', initial: 'ㄔ', final: 'ㄚ', tone: 2, syllable: 'ㄔㄚˊ', pinyin: 'chá', exampleWords: ['茶 (tea)'] },
  { id: 'comb_chang2', initial: 'ㄔ', final: 'ㄤ', tone: 2, syllable: 'ㄔㄤˊ', pinyin: 'cháng', exampleWords: ['長 (long)'] },
  { id: 'comb_che1', initial: 'ㄔ', final: 'ㄜ', tone: 1, syllable: 'ㄔㄜ', pinyin: 'chē', exampleWords: ['車 (car)'] },
  { id: 'comb_chi1', initial: 'ㄔ', medial: 'ㄨ', tone: 1, syllable: 'ㄔㄨ', pinyin: 'chī', exampleWords: ['吃 (eat)'] },
  { id: 'comb_chu1', initial: 'ㄔ', medial: 'ㄨ', tone: 1, syllable: 'ㄔㄨ', pinyin: 'chū', exampleWords: ['出 (exit)'] },

  // SH combinations
  { id: 'comb_shang4', initial: 'ㄕ', final: 'ㄤ', tone: 4, syllable: 'ㄕㄤˋ', pinyin: 'shàng', exampleWords: ['上 (up)'] },
  { id: 'comb_shei2', initial: 'ㄕ', final: 'ㄟ', tone: 2, syllable: 'ㄕㄟˊ', pinyin: 'shéi', exampleWords: ['誰 (who)'] },
  { id: 'comb_shen2', initial: 'ㄕ', final: 'ㄣ', tone: 2, syllable: 'ㄕㄣˊ', pinyin: 'shén', exampleWords: ['什麼 (what)'] },
  { id: 'comb_shi2', initial: 'ㄕ', medial: 'ㄨ', tone: 2, syllable: 'ㄕㄨˊ', pinyin: 'shí', exampleWords: ['十 (ten)'] },
  { id: 'comb_shi4', initial: 'ㄕ', medial: 'ㄨ', tone: 4, syllable: 'ㄕㄨˋ', pinyin: 'shì', exampleWords: ['是 (is)'] },
  { id: 'comb_shou3', initial: 'ㄕ', medial: 'ㄨ', final: 'ㄡ', tone: 3, syllable: 'ㄕㄡˇ', pinyin: 'shǒu', exampleWords: ['手 (hand)'] },
  { id: 'comb_shui3', initial: 'ㄕ', medial: 'ㄨ', final: 'ㄟ', tone: 3, syllable: 'ㄕㄨㄟˇ', pinyin: 'shuǐ', exampleWords: ['水 (water)'] },

  // R combinations
  { id: 'comb_ren2', initial: 'ㄖ', final: 'ㄣ', tone: 2, syllable: 'ㄖㄣˊ', pinyin: 'rén', exampleWords: ['人 (person)'] },
  { id: 'comb_ri4', initial: 'ㄖ', medial: 'ㄨ', tone: 4, syllable: 'ㄖㄨˋ', pinyin: 'rì', exampleWords: ['日 (day)'] },

  // Z, C, S combinations
  { id: 'comb_zai4', initial: 'ㄗ', final: 'ㄞ', tone: 4, syllable: 'ㄗㄞˋ', pinyin: 'zài', exampleWords: ['在 (at/in)'] },
  { id: 'comb_zen3', initial: 'ㄗ', final: 'ㄣ', tone: 3, syllable: 'ㄗㄣˇ', pinyin: 'zěn', exampleWords: ['怎麼 (how)'] },
  { id: 'comb_zhi1', initial: 'ㄗ', medial: 'ㄨ', tone: 1, syllable: 'ㄗㄨ', pinyin: 'zī', exampleWords: ['知道 (know)'] },
  { id: 'comb_zuo4', initial: 'ㄗ', medial: 'ㄨ', final: 'ㄛ', tone: 4, syllable: 'ㄗㄨㄛˋ', pinyin: 'zuò', exampleWords: ['做 (do)'] },

  { id: 'comb_cai2', initial: 'ㄘ', final: 'ㄞ', tone: 2, syllable: 'ㄘㄞˊ', pinyin: 'cái', exampleWords: ['才 (only)'] },
  { id: 'comb_cong2', initial: 'ㄘ', medial: 'ㄨ', final: 'ㄥ', tone: 2, syllable: 'ㄘㄨㄥˊ', pinyin: 'cóng', exampleWords: ['從 (from)'] },

  { id: 'comb_san1', initial: 'ㄙ', final: 'ㄢ', tone: 1, syllable: 'ㄙㄢ', pinyin: 'sān', exampleWords: ['三 (three)'] },
  { id: 'comb_shuo1', initial: 'ㄙ', medial: 'ㄨ', final: 'ㄛ', tone: 1, syllable: 'ㄙㄨㄛ', pinyin: 'shuō', exampleWords: ['說 (speak)'] },
  { id: 'comb_si4', initial: 'ㄙ', medial: 'ㄨ', tone: 4, syllable: 'ㄙㄨˋ', pinyin: 'sì', exampleWords: ['四 (four)'] },
  { id: 'comb_sui2', initial: 'ㄙ', medial: 'ㄨ', final: 'ㄟ', tone: 2, syllable: 'ㄙㄨㄟˊ', pinyin: 'suí', exampleWords: ['隨 (follow)'] },

  // Standalone finals (no initial)
  { id: 'comb_a1', final: 'ㄚ', tone: 1, syllable: 'ㄚ', pinyin: 'ā', exampleWords: [] },
  { id: 'comb_ai4', final: 'ㄞ', tone: 4, syllable: 'ㄞˋ', pinyin: 'ài', exampleWords: ['愛 (love)'] },
  { id: 'comb_an1', final: 'ㄢ', tone: 1, syllable: 'ㄢ', pinyin: 'ān', exampleWords: [] },
  { id: 'comb_ao4', final: 'ㄠ', tone: 4, syllable: 'ㄠˋ', pinyin: 'ào', exampleWords: [] },
  { id: 'comb_e4', final: 'ㄜ', tone: 4, syllable: 'ㄜˋ', pinyin: 'è', exampleWords: ['餓 (hungry)'] },
  { id: 'comb_er2', final: 'ㄦ', tone: 2, syllable: 'ㄦˊ', pinyin: 'ér', exampleWords: ['兒 (child)'] },
];

// Helper to get combination by ID
export function getCombinationById(id: string): ZhuyinCombination | undefined {
  return COMMON_COMBINATIONS.find((comb) => comb.id === id);
}

// Helper to get combinations by initial
export function getCombinationsByInitial(initial: string): ZhuyinCombination[] {
  return COMMON_COMBINATIONS.filter((comb) => comb.initial === initial);
}

// Helper to search combinations by pinyin
export function searchByPinyin(pinyin: string): ZhuyinCombination[] {
  const search = pinyin.toLowerCase();
  return COMMON_COMBINATIONS.filter((comb) =>
    comb.pinyin.toLowerCase().includes(search)
  );
}

export const COMBINATION_COUNT = COMMON_COMBINATIONS.length;
