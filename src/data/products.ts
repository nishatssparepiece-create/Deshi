import type { CategoryInfo, Product } from '../types';

/**
 * Curated DESHI product imagery URLs.
 * Replace any URL here with your own CDN / Firebase Storage URLs later.
 */
const IMG = {
  toteMarket:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBIvXgSjXs65fAlJlG3zC1zzV5hV3yTquDBjSIiQAU_uwvtGCfDRLN38ecLm_nxETe7wI8nvwXHfUO74sgUIbRNz0T6z4Lact5mfi7890StZkV0fzWHJZktvqFpdpjrWWHc_9LIKc_ghtGha9tfQFLTlJJoawfzSFnxHpPHEexpfReIk-tBeh4dWwnknjJoSOzmqTDNrhvhgI03JGuntWfjUc1XIEOwLAjrmX91hYmC',
  toteClassic:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuANjC0FiOJkQXWmHLRpFkjwRkmb41UkcnoXodBUkvW8qpYS9_sgo1rCDc4fnCWBFwt_JWnfCuxc0qQxhVaUxCj72s4x1saF30cUHxBoyHTw8umWvAv1IZGApwz_cXhfIORdKvK2d3aoBSyRwaY3o7IUe0h96tbJt7AvGkF77R33znQX3-nv8yNr3Xmnh7rHXpVxnvXEe9pJ7H5qGZmcepDd61Cgn0QhDTG1YIzEOn5l',
  toteForest:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCoC0L8EPrP6aMo_61Oq8NiZMxTIYI9TDj8_1SAWwZgmqqURKq7UMaDtvfDrUBTSFsQDf3L6DbsmfB2MwqxGBu_aJtSulcP3fjBTVIfH8WvvV4YykD1HCTU2S5gZh2evs_1rShY5VLzdTikIvE6Cev8QAQ_JLQ4mBrd3hc7GnSUr-O6gJkC5hLhshE0N5SQLu2lzCeo7aGFTnE1vq98GziV8LkPO5SILwEcEIfbn0mG',
  toteTerra:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBK5qwHgbP0RZz3etIz6D12srZwcw8j1qhf8gdEPfHyJu5Qj85OTLypX4vyB0bsfo5QlynnJktaI1fLfYNhNEOIsLKOilyDs6ojXwgtTDVD4yMQSaKZD6r8X4U6D_zpMbyFI2SwxyCBwr6iPvudYUxdgubOPT2SGTJQSxWW-WGSd8QaaXSIafR_lAFLG8e7jBtXthqv1gVg9hTjxBNNHFFh8IBciDOTm9RZ9EsmYAoc',
  bagsCategory:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ2e574Mpi-K67hMzUnM00w0a-Zx5gQTUuIdGDg1aAciP_RjwjxQlXPJ2CHh3POky8xFoSFlJtoiJQN_XPu6YznINvHzqiRIQbzdHDg7xeOVimovtfpL3zt1BVThHGNXtwsbQ8d2WpXzI2jHqAwdKEvs2FzTN2ZWnYf1uRHFodwd19rEAunribZsOD9EDjVpTExvQmQXRRz99vlEE1eBhbgtbZsTYdvWud-UyMPQTC',
  laptopSleeve:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDzI7WDeF0-sV-L5vwe5NlJ3obe8feHepr-PBRJsSuvGVVKBhaW0dJs02iM6GtJdDr-Mi_7v0nVU7Ugv6zIRRR5MWjSoiKqXYMAUFTM09M0XJTZU37rWYMa0GEd3iAMtG8zVYDJPzkbjZneDG_Q7CBsX4apGzgGQdcOWiYQvvt0zqY5rOBfPzrxhKgxNYKSdrB4a6IducAu1RW4ZE6GalqVR1XSZTQgA7Ir9O8kJ59X',
  travelDuffel:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA8Yf4jWq8eJ6f4hO5_ccYpvQlMjObl4UFuztijP690KvxR8zDWkSNM3Y0GAEc15mFbMcbCV1agQunQwq-yb4TB7Zy7UlS0AThfi6enBogKdPoTXOgl-KgVXdeuEnzxtkwqNleSQ4g-iKupBoQbVvYHS5oXWHz8EKPzoW1E2YR8D0ilQdvnftu1A8G2kuVMSXHrBOaTWZDSROOAPhllqTdu75zRZnWCeerGoGBN7NDq',
  basket1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCuf4eHEOzdH_UOoRSKkXpBMAGt23sGa_H4SvJUkq46fz3jR61VE3ym9Aa78vr5MhNzWbYFoHtiPHQHzQspLxTZBM9JxMs7J5O0BNpN8wulCG-uDY_qvNMNE5dvvdLsRzOiqp8UUOhu23PIu9yeLBv5RisvESvBv1ftDy9La4DD0oJ8QLIW7fZ22rC2PNBuXNL_a8uxD9GVnNSz6d_qahzGldVhbpNg7372z-nJld_-',
  basket2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC9FTSHS_sCf1QJ8ULQHz_ptF2OF-YjxdQLZcK0pyRKBuyz0gsE5SygPPyx-QiijWOq0S0G1gP4NOsFgmq52ZkewecKxNNOPNJlhWtiT1Y0OF3X0cDg5rZpy4AB0TFYTt6Sy9bEiP49AXF3Mf8VIUH2WPhOz03g_qO2br9R7nwZFkgXyKsTNfzP917B4KOWSNER-hsmrmKcWvF1IBC4NEP26SIhrOoTX-xcFoC787cq',
  basket3:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD3VdMqJHVj0X-ir_LLipYuvC5fJTisCplv6LNEtbDYSRakgp3BaI3iEgaJ93MBNQVnrkwe6nJuanNpVINK52-1wfqUOztglc0EwIe71-1m4JoCXu_NQHQH5c_1JJ9LkDUY0TfaT3YarjTb9IZv3WAWVCtvFYlaYjeriqyXDAm5ZnTPutDR2uR6ZtYd_UQiV44yiADQRgwl40Mqed7NusXeQA_qohnyysvN2PLROWgx',
  basket4:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAn4wRAO5nJmGjSM_MT1c8zvVle7CgCP7Zi2EuMTRZA9DVoBowJJgLAfobh5R7_PEQ8AXr6zUPKzViaUzElYCsB5dUGes_gaiBFUfedjS0v4Gyjaq_yCenuhsfoh5giynkomDVCyDGRXu_azznA9uxSCpGyMdQ_-sNNWTBoN3ZbxEX4xOAz1HmBL_esuQr0xmEbmyJDroP6dBDy_AimMZN4kMn1Ffxg5EtkN_j0Yc37',
  basket5:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBVt1AlnS3cXjSxGdIMrjQFOiqThe2qzLxazfqATtkxcXaD_6LXOSliHdx52i1rp70rJsw8R13OtArQmjuRELwFTAgQAp5nIGRSFRga8l4MRynbq-fJk22lj3XvnzOkC3dnVkagkqTlYHja0lznKJGwI965c4OS1EOJ8xHBTv5QBAuB0ldV-MCLbaOxE36kpxY_fX1PTk6LMY6PqobDCsjk3HHDcckevNMfFAiVLqdQ',
  rug1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCIKCxm2pbWoJRB4QBEVa1lnrvKrEuqjgLw6_4lAH5mry2s934-SVZ2p-wB8U64xLxbfWAVHkxKINbtgafJAaodcIKJvLettgCbMdOFhu1eFxcPb2vl0SxzhjzYu4QEqhtgYkD7Rc9x-D8HgAZujjQKAo7YVVWHqZHNihmhIkJ4OSaHpgAgpiiztmLi-fSWqZuxSJdEtCJcC-lu55fhUO_f2CTVoD_8S4IhYISQ-Xe6',
  rug2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDBuw9EnDva12TYc8n7qM64929SlVUcA7w_oVbnSDtZJ6Sz1eGswvZAoM7_cP5L5XJdN0dEl6pZmCL-H4EiIv3lAyyIbr7XaMFFhQgqsHE7IGqyuhIcVnKB-v_gLrI5O9e51onErsZc3CTCnIkTKDLM_XQJJGaSriXo5CgspiPaxh55GB0o0lrEc2q0ZiTan8XOyWuv-38nkjLIUBTnIE7QF6JrUrRFYX_rFMLw3txq',
  rugOval:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCK9d-5PUxFgZaMqmPPZ3o8SEr16DqWBK3w_44Z2wB33ZF9dBpe_mzJxmV3VfkpAIbkK1jy-Enmt5hyVJ-yqXJtla94yBYNkGZlFR54KfRTy9tMPw2Oi9XNbTlbwMxp3w5o0pbD26O3UlucGiHp4j42SXzRVaRcsaVK6f7mvULNHkZoCsVQZL5rp4P5f79fZVAo86uZA3ImUPuRHH2Hoy-jVLqkAfijqG_gH5uTTirw',
  runner1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAifdfwp2C5TrKPin-VMH76ArYt8vAs4oG7wbgDN0PQXWljyT7ds65uIAMIsBoPAeOTdFe9PquBuAsqNxI5bI_HgBRmrtF5W6j7u776EI_t7zhb9JCe4pJfUnrqgir6YiXLKzkYKFblNNcWuWQqVqEnbEqhBKG8SZheGkhHWicnIu5NhANt0w_XxSlgVrkTI5m9SWdl6A-OgoYOwrvEXGxEIsPYrjXF70UazYDQfYwx',
  runner2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBt4Qbgk2GR1yKD57DLo7fVisvON1IVbrETbXUoGv6aDnGzXTQh_6tkHM4o7ZtEcBhKh4k1wEOKwVctI2EUE892bev7uQnVjKqIlp0KUL6qDmu_-ub8CV4obsKNNhhq-GJZ6G3QFEA5ebamB7LXH8p1nShoiDfwXsvwQtEhABGovNyqb7FWKVnPBNuEEm14REsfPSFLPoQ7c9jjq3wX9gJc4W9W8j3Z_SSAak-cyBVm',
  runner3:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCFv1HxjcLe1HBDzBDCFatZrdOafZNK5yo1lQT7wX6TySdFKItBu6TjjULS8I0P9CFEBf7cNKiQkxaVPBEpw5BjhfFC25kGzaUeIBGMUqSX9uryIY3Tlb1UOHWrEC7kmhfYRuZtYrERhvdaxJ1f6vsmUwbbk3I7w98t5pevlacbXvl4Ua1uJBXqnS2vcU_tVaiXqTUq7uNEJGFiCL34Edi9o63wZBnf2NXroh7FbUQP',
  runner4:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA2oEqyAQ0VY3YzBJa3a6Zq9gE4DtlJeLB09TnbhTyJ5j5dJpjWYBKS7CiD_4w4UlvfJYH1jw26rXCRrKOArX1Hf-ct3BcM7-BX_qFY7l3BAjHM8XfmxjeTowXh1qbkcA96Bb2k5RgFOBq-M9FrShrA8CH0qJdql9_yxmI4e5efuL2sjKH1SmHc6jG7pPrj8gcaSnBwKB5GJTrhU1ztexikl2Ehp1dugIeYGHJJJoYF',
  planter1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDpy1Gq9pyQTSOGC6PmLimlIS7i7OUquMeQxTYYY8JVqBQnl8inUPd4_KVriYC9mVUxhW3BJNtqds7eCUs_sPuZ_TFSrYCOGNbecxIMv0m6AAadQsmG8757ys_L_al_ej0n5-4d5npT7nsFgecp_TmHH3ozP2BpkEVQ-dPPpvIKLCMbGbVJPvqPDx-cIaDrF52im2YqVzeSLt2NJ8fS1Q6z97ePt7qmHqJODRv_QQQ0',
  planter2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDGy1p93GJf9w5T3nXsUt_XnMy7dLEb5JG02kx3k4nsc9otpzaBTBWISNMAgW1QgmsXWrSgC1EDBgd4vIreYjNqg6ONcqf7rXlDKbtWscDnQLj_QzUES8ajjISHdQJegMdJiZFel8uAMwf4YN17p3RPLG53rsnrMlc-QkCWlznR5f5HYcRI_wc4JYbrUY9D5K1mytLk-D01L439EcGA9M0QDdytrThUQ9lgLkOJ2shU',
  planterHanger:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDYS8bqlHu7aWR6MwpYFS7OVf-gCweSwlA0qy3pWZXLiHPPbITIX4G7JOam9zbncuoo0N4ms4qcqGA0-4boG5hefZ_9N_8APrWS4cz50ivfnNLTgGZvzrZlgRsG9-ZUF9mNVlHNloCTAT754_CK-sNK75omX6LKgl1DtAe4O78b9zZYN_iAGXkHs7H6ogd58Sbs2ETgUvC_-EnHftFYRIn92INeTxqTLs11uhwiXe-u',
  wall1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB_kz_bFi15zUAUrzA9ReiSV8Of1Mj62wAOwEoP0g7iusYRmwpNnxsLAf21zqnBD7AckMG_grAm4u0-4a5tkyltzsctIp29fbBYDHYq6feTaP9-pMakXcS04zqPqXWpRn7hld9TkLErEcw5CsMq8koh4s58Hm1YwiM6Qa0T-f45YYEAJwHsChiGkZ-XiUBECiP42THZEeNOt-Bx1qCzd46aPSaVG9ObZiC4zjuYhlMv',
  wall2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuA1VMWNpxpJH2L-mUctBKoCDmNkWI2YwF-Tp2LsmXu-AuJF6hWIy0drS1Q6QqLzfvr3Vx-gi179BWpssiedS0pEFlQYkLqtzhgE8V-N1dORAE2ZhkjHQyvIKzZ3EP0k4JfR4T7tK3aI_9OiAtPqjjWlaTNMcNKWEQiogVH_xJao6si88fNlqg8L-2LVpYXJo-q1GViBMZ1R6Xhib-7FbzbQZZ7aLG5gQ33NYEOMNpns',
  hamper1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDBvgOUQZt67o8CDVL1nYeP8v-nsmwp2T1EBVKgfLP0HlpHMxFDnSG7Q7X_KAUD_9JTUJuFE39bkS6iGFZaYbh6vWAHJWBzLXXToMWt495zda6O6YaTjJ9oRsG7-Wb586srciPd641LH--80SQCRGcTz569s44zN4B607E0ambLCIU85rN-yEV5PwUdYuUtfnJYG3rlXKvX0qHVOxcijFQPfO7Dy9WFAmFvWMi-OLu5',
  hamper2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC-bQ0nf3A0ZPaWRNbbmhaNIFbP5K7ocVANJrATQvm3R0no6wF48OROkjXR09KUA8pW_V5Od2-oP3E292zeP0PS-yk4b_FoWp4KWNKR8_1Qza5z2l2i5sCP8vnO_8aC4WDq1CKmR8XkCGIPtwvxFHPzbzJ56Qvpx8Siy-p2gH3FU-C2SCMa03r7MessnoU5sCQWB9p4nOsJNGmZWulT0UMszaRhgA0sJ_28bH11m8ma',
  placemats:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBREUNXUC5C9SV_qE8B-YgeFZjGsDWP1esIF4sQfyEwNdthqpnT4c12mSViX6BZ9cXLoB4oqoxIPknJTBs7oLK7re3hkSdntim5z-PitbJW_0NCNgtdKAIUf9Ed5iwppeHoAoC6-boqKvZak3DHotclsUYpvq69wwoRtd-5iC5xPh2Z8O-SbhSmpasNxPUdEBk0q_3cY9vN_TS6mwn0NOcp3eNmAxYOBIWvbE1DW562',
  pods:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuARuFuZN5LMuOogqLkyvFYU_VwqWb6Zj1Bc97GHjS8J7y3mkQfv3Ywjm8raGdJ8uK6OH806n3lXxIL9XOWlAUxg3iLkq7PvDGlb9nzjRKM18MGpx3gCA8vInx4wNh23uEJneVd9YKt8vFF5Zsnybx54AgN-_DTGMKvjY9a9Qpf0l32FyyyIZszTud5XL3HuAsyvdYq9RkKsqiaNwyTogQmxvqOif_HKRMb5OcTYBVIR',
  pouf:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCVrwEFSG388QgYLmhvesLU37vEDMcWydWnGYPIqRXLxWCvlXS2m5_QZnN_YkWeEo8YQPuqvWDhgKGBz7jrKuJQpkTGuA7XakpYKZb9JPjaH1BQMF5rw9wVljrX7IyuJhShhqN_QWZ9gNksOWnTtE55pHZPDD-5k_f7L9ewoo13jc47XNHlgnAnL48YOjsSOT23MpZcdIJU5NilvAagovotsYUpSHDX-Yfgxzgelij-',
  coasters1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAzsznvU3yw9uGEr_Yuf_VD8Ql2W6FKPeJuR0WXqzYb-8HS7S_HrL8_kSbozGxd-Zh1bqt17qw539_ls0wN-bbsb78gaPhNEVJ7CBxgY2Uw26KaBtE8eBpxTEOK_MgmKgCs_yyCNRuFuH0UNu52tewo-d_WvAhyIylgs4D0lyMELrE6kepruS0bT0UJTUNWpu8rZaad9oKZncjQFJn8NYO-93L-hxyxMrUtRwRsDaST',
  coasters2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDXsfM49KMzBBrzVB_qiTTHgunA7Ky4Cu9XbvRVFjLffhIjHrMesQM92Lppbt05uJGY6hkGapiCxOxoZUoUourHaYjuqzgmT0FIBP0oyu6gYEcAKlHP2N7ZlX2-xSn0whl5C77fj42w1dPWhJ7M36JHs7ii2aGkz4SFGl6bu2WGVTFOr38mIefGQ5_Rue_fxCkuJedrU7_KGgMbx3i_QfHef7gXjV9p5ROCgvsq-dBL',
  bottleTotes:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAeJlzeEAsMvJbUmxGTHW_hro9dq6eXloU75HmWnHwq5vc5jtkZZ0bttOMOLvxJBtcEns_SlhFQ-oV2QmWsK9HubTAuPszIknz41IfjvKWSZBOA_pCWIylMZIIlu-DoilLTBZMxca2z3tQhxQX5Uy-oVeybCaQiXmIvhm9fFxa_rPw53KSMWTukWs0YCpwSoGPM8h_kWRc0pKos95_EtemAEVPGxJ-q-nKIIj38M1b9',
  deskTray:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAK1eZJXbHDDsvnxRrA1pioQgDEPLXpSReUNlt88_nCKbrQ04uSomZVYbxHkqWoWftidzVY5wAzSD3mNOQejDcpI1iorQ7IijRMG26z08SFO8r7NPhUQmqG_3FaKk2E0QYvtV5zn0V3ixw1GgUsC5Pk7_iPcpFJy3qLRABHmN9rFPE2TvmNpjCmq7Xv8CXAMMAJPCXEPTVfO7TykoJS69FWTGrJvdZmbfboMz2FR_TX',
  homeDecorCat:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuB0ptdAaGjR44P5Is8eWnwDHSqpnCsqSQBSaXvZe_Dh33TERYZVQKY7U1uiLadwhXFn-yovCWK9e70GUzRIydXL1FT-kywYpEqAEHb8aIKVFlWbJh58UntXJF41E3iNIX7gtedNwxFaKZdABBXqBD3vv8BIuVqAi2KpTjjMVat8uDl6kid26NYAqqdoyif7VwBRrcq5BvUYzY4fBiFmxZKOrLv2lTArzFC2_1vCvtmU',
  storageCat:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBnv3bTeTeQwIjDFiV5cKwFDIq1B90ZKl37unQ2qVRScE47lv2lf9tsrRf56pFR2wP4d1zeVCkLL4HNKAPr_zgKjqCRgE8muY0RpgIoi3OZN6AYia1dstLso1QbA3OFjpvrEH6aUle34o3FlLxka8j8y5I8J3UrlQ0aCW28ghxc2xELmMH1pI4adwYUBLLkmbypyNAKyw3q7erYrJmTtsRb6PZK9pHbdJlx2go1eYsk',
  tableCat:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBky9QdBjfb8Y9jhzEoNH8oJZVUOmT3xO3XERTXu88jCeMfIIE_FNxuykBr3CKDAaoXftdtBUhZTG4hhewPT512ScezoGzZ5VU-DvLylT47dNqR6xMOZuDerqPZ717clx6DX0kZgvGFFMwCy4HyaJokigs3r601BgRMmQcV-3Mos5qZeBTkonPdUbVd7iRswZUY19tlX3K2yvv7b2jXXfPq-YyLx8cZoIChSIMPe_FK',
  crossbody: '/src/assets/images/jute_crossbody_sling_1795891362519.jpg',
  cushion: '/src/assets/images/jute_cushion_cover_1795891361984.jpg',
  wallet: '/src/assets/images/jute_folded_wallet_1795891362199.jpg',
  pouch: '/src/assets/images/jute_zipper_pouch_1795891363958.jpg',
  yogaBag: '/src/assets/images/jute_yoga_bag_1795891363532.jpg',
  keychain: '/src/assets/images/jute_braided_keychain_1795891363375.jpg',
  notebook: '/src/assets/images/jute_notebook_cover_1795891363827.jpg',
  lunchTote: '/src/assets/images/jute_lunch_tote_1795891365471.jpg',
};

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'bags',
    name: 'Bags',
    nameBn: 'ব্যাগ ও টোট',
    description: 'Structured totes, laptop sleeves, and daily market bags built with thick braided jute and reinforced cotton webbing.',
    image: IMG.bagsCategory,
  },
  {
    slug: 'home-living',
    name: 'Home & Living',
    nameBn: 'ঘর ও সাজসজ্জা',
    description: 'Hand-coiled storage baskets, scalloped area rugs, and table runners that bring warm Bangladeshi craft indoors.',
    image: IMG.homeDecorCat,
  },
  {
    slug: 'accessories',
    name: 'Accessories',
    nameBn: 'অ্যাক্সেসরিজ',
    description: 'Everyday pouches, wallets, yoga carriers, and thoughtful small-batch woven goods for life on the move.',
    image: '/src/assets/images/jute_zipper_pouch_1795891363958.jpg',
  },
  {
    slug: 'everyday-essentials',
    name: 'Everyday Essentials',
    nameBn: 'নিত্যপ্রয়োজনীয়',
    description: 'Plastic-free shopping carriers, insulated lunch totes, and utility holders woven for daily routines in Dhaka and beyond.',
    image: IMG.tableCat,
  },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'deshi-01',
    slug: 'sonali-classic-tote',
    name: 'Sonali Classic Tote',
    category: 'bags',
    price: 1150,
    compareAtPrice: 1350,
    description:
      'Our signature structured everyday tote woven from sun-cured golden Tossa jute. Features an internal organic cotton slip pocket, brass key clasp, and comfortable braided shoulder straps.',
    details: {
      material: '100% Natural Tossa Jute with unbleached cotton lining',
      dimensions: '40 cm × 34 cm × 14 cm (fits 15" laptop)',
      care: 'Spot clean gently with a damp cloth; air dry in shade away from direct rain.',
    },
    artisanNote:
      'Hand-loomed by a 16-woman weaving collective in Jamalpur who earn fair living wages per piece with zero intermediaries.',
    images: [IMG.toteClassic, IMG.toteClassic, IMG.toteClassic],
    tags: ['tote', 'work bag', 'laptop', 'unbleached'],
    stock: 24,
    rating: 4.9,
    reviewCount: 64,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'deshi-02',
    slug: 'padma-market-bag',
    name: 'Padma Market Bag',
    category: 'bags',
    price: 890,
    description:
      'Roomy, upright market tote crafted with double-twill jute fabric and forest-green dyed handles. Designed to hold fresh produce, books, or weekend essentials without losing shape.',
    details: {
      material: 'Heavy-gauge golden jute with vegetable-dyed cotton handles',
      dimensions: '38 cm × 36 cm × 18 cm (Load tested to 12 kg)',
      care: 'Shake out crumbs and wipe interior waterproof starch layer with a cool damp cloth.',
    },
    artisanNote:
      'Woven by artisans along the Padma basin in Faridpur using monsoon-retted golden fibre.',
    images: [IMG.toteMarket, IMG.toteMarket, IMG.toteMarket],
    tags: ['market bag', 'tote', 'eco', 'groceries'],
    stock: 32,
    rating: 4.8,
    reviewCount: 49,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'deshi-03',
    slug: 'meghna-laptop-sleeve',
    name: 'Meghna Laptop Sleeve',
    category: 'bags',
    price: 1250,
    compareAtPrice: 1450,
    description:
      'Minimalist padded laptop sleeve pairing textured fine-loom jute with soft quilted khadi cotton interior and an antique brass snap closure.',
    details: {
      material: 'Fine handloom jute exterior, quilted organic khadi interior',
      dimensions: '37 cm × 26.5 cm × 2.5 cm (Fits 13"–15" laptops)',
      care: 'Brush dry dust gently; avoid machine washing to protect padding.',
    },
    artisanNote:
      'Cut and stitched at our Jessore partner workshop, supporting full-time craftswomen.',
    images: [IMG.laptopSleeve, IMG.laptopSleeve, IMG.laptopSleeve],
    tags: ['laptop', 'sleeve', 'commute', 'tech'],
    stock: 18,
    rating: 5.0,
    reviewCount: 31,
    isNew: true,
    isBestSeller: false,
    isFeatured: true,
  },
  {
    id: 'deshi-04',
    slug: 'surma-crossbody-sling',
    name: 'Surma Crossbody Sling',
    category: 'bags',
    price: 1450,
    description:
      'Compact hands-free crossbody bag with herringbone jute weave, smooth cotton zipper, and adjustable tan webbing strap for effortless city errands.',
    details: {
      material: 'Herringbone woven jute, YKK brass zip, cotton twill lining',
      dimensions: '24 cm × 18 cm × 7 cm',
      care: 'Spot clean with mild soap and cold water.',
    },
    artisanNote:
      'Crafted by women artisans in Sylhet and finished at our Dhaka studio.',
    images: [IMG.crossbody, IMG.crossbody, IMG.crossbody],
    tags: ['crossbody', 'sling', 'travel', 'city'],
    stock: 14,
    rating: 4.8,
    reviewCount: 22,
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'deshi-05',
    slug: 'teesta-everyday-duffel',
    name: 'Teesta Weekend Duffel',
    category: 'bags',
    price: 2950,
    compareAtPrice: 3400,
    description:
      'Spacious weekend and gym carryall crafted in high-density laminated jute with dark tan trim, reinforced base studs, and wide detachable shoulder strap.',
    details: {
      material: 'High-density woven jute, cotton canvas lining, brass hardware',
      dimensions: '48 cm × 28 cm × 24 cm (32L capacity)',
      care: 'Wipe with damp cloth; store stuffed with paper when idle.',
    },
    artisanNote:
      'Assembled by master bagmakers in Rangpur who specialize in heavy-stitch travel silhouettes.',
    images: [IMG.travelDuffel, IMG.travelDuffel, IMG.travelDuffel],
    tags: ['duffel', 'travel', 'weekend', 'backpack'],
    stock: 7,
    rating: 4.9,
    reviewCount: 19,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'deshi-06',
    slug: 'jamuna-storage-basket',
    name: 'Jamuna Storage Basket',
    category: 'home-living',
    price: 980,
    compareAtPrice: 1150,
    description:
      'Sturdy hand-coiled cylinder basket with stitched side handles. Ideal for throw blankets, children’s toys, laundry, or living room clutter.',
    details: {
      material: '100% hand-braided natural jute rope',
      dimensions: 'Diameter 32 cm × Height 34 cm',
      care: 'Vacuum gently with brush attachment or spot clean.',
    },
    artisanNote:
      'Each basket takes 6 hours of continuous spiral coiling by Morium Begum’s collective in Gangachara, Rangpur.',
    images: [IMG.basket1, IMG.basket2, IMG.basket4],
    tags: ['basket', 'storage', 'home', 'nursery'],
    stock: 28,
    rating: 4.9,
    reviewCount: 58,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'deshi-07',
    slug: 'shapla-table-runner',
    name: 'Shapla Table Runner',
    category: 'home-living',
    price: 1200,
    description:
      'Hand-braided dining table runner with subtle scalloped borders and raw natural sheen that warms minimalist wooden or stone dining tables.',
    details: {
      material: '100% unbleached sun-cured jute',
      dimensions: '180 cm × 36 cm',
      care: 'Shake clean after meals; spot blot spills immediately.',
    },
    artisanNote:
      'Braided on traditional wooden frames in Narsingdi and Tangail villages.',
    images: [IMG.runner1, IMG.runner2, IMG.runner4],
    tags: ['dining', 'table runner', 'decor'],
    stock: 21,
    rating: 4.8,
    reviewCount: 37,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'deshi-08',
    slug: 'sundarban-braided-floor-mat',
    name: 'Sundarban Braided Floor Mat (4×6 ft)',
    category: 'home-living',
    price: 3850,
    compareAtPrice: 4400,
    description:
      'Architectural scalloped oval floor rug woven from thick 3-ply jute braids. Grounding, naturally anti-static, and comfortable underfoot year-round.',
    details: {
      material: '3-ply braided Bengal golden jute',
      dimensions: '120 cm × 180 cm (4 ft × 6 ft)',
      care: 'Rotate every 3 months; vacuum regularly without beater bar.',
    },
    artisanNote:
      'Crafted over 4 days by veteran floor-rug weavers in Jessore.',
    images: [IMG.rug1, IMG.rugOval, IMG.rug2],
    tags: ['rug', 'floor mat', 'living room', 'scalloped'],
    stock: 5,
    rating: 5.0,
    reviewCount: 27,
    isNew: true,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'deshi-09',
    slug: 'madhumati-coasters-set',
    name: 'Madhumati Coasters Set (6 pcs)',
    category: 'home-living',
    price: 450,
    description:
      'Set of six tightly coiled natural jute drink coasters tucked inside a matching woven caddy. Heat-resistant and gentle on timber surfaces.',
    details: {
      material: 'Braided golden jute with vegetable wax finish',
      dimensions: '10 cm diameter each (Set of 6 + holder)',
      care: 'Brush dry or dab with damp cloth; dry flat.',
    },
    artisanNote:
      'Hand-stitched by emerging young artisans in Bogura.',
    images: [IMG.coasters1, IMG.coasters2, IMG.coasters1],
    tags: ['coasters', 'dining', 'gift', 'tea'],
    stock: 46,
    rating: 4.8,
    reviewCount: 89,
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
  },
  {
    id: 'deshi-10',
    slug: 'barind-cushion-cover',
    name: 'Barind Textured Cushion Cover',
    category: 'home-living',
    price: 780,
    description:
      'Tactile handloom cushion cover combining raw jute yarn and soft cotton weft so it feels gentle against skin while adding organic depth to sofas.',
    details: {
      material: '60% Jute / 40% Soft Handloom Cotton, hidden wood buttons',
      dimensions: '45 cm × 45 cm (18" × 18", cover only)',
      care: 'Dry clean or gentle cold hand wash inside out.',
    },
    artisanNote:
      'Woven on pit looms in Rajshahi’s Barind tract.',
    images: [IMG.cushion, IMG.cushion, IMG.cushion],
    tags: ['cushion', 'pillow', 'sofa', 'living'],
    stock: 19,
    rating: 4.7,
    reviewCount: 16,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'deshi-11',
    slug: 'rajshahi-wall-hanging',
    name: 'Rajshahi Woven Wall Hanging',
    category: 'home-living',
    price: 850,
    description:
      'Contemporary geometric wall tapestry knotted from bleached and natural jute cord, suspended from a solid brushed brass ring.',
    details: {
      material: 'Hand-twisted jute cord, solid brass hoop',
      dimensions: '42 cm width × 68 cm drop',
      care: 'Dust occasionally with a soft dry brush.',
    },
    artisanNote:
      'Knotted by hand in small numbered batches in Bogura and Rajshahi.',
    images: [IMG.wall1, IMG.wall2, IMG.wall1],
    tags: ['wall art', 'tapestry', 'decor', 'macrame'],
    stock: 12,
    rating: 4.7,
    reviewCount: 14,
    isNew: true,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'deshi-12',
    slug: 'bogura-planter-cover',
    name: 'Bogura Indoor Planter Cover',
    category: 'home-living',
    price: 620,
    description:
      'Breathable woven planter sleeve designed to slip neatly over nursery pots, bringing warm natural texture to indoor monstera, palms, and rubber plants.',
    details: {
      material: 'Coiled golden jute with water-resistant inner base pad',
      dimensions: 'Diameter 22 cm × Height 24 cm (fits 6"–8" pots)',
      care: 'Always use a drip saucer inside; wipe dry if damp.',
    },
    artisanNote:
      'Coiled by a family cooperative in Bogura.',
    images: [IMG.planter1, IMG.planter2, IMG.planter1],
    tags: ['planter', 'plants', 'balcony', 'decor'],
    stock: 30,
    rating: 4.9,
    reviewCount: 54,
    isNew: false,
    isBestSeller: true,
    isFeatured: true,
  },
  {
    id: 'deshi-13',
    slug: 'sylhet-folded-wallet',
    name: 'Sylhet Minimal Folded Wallet',
    category: 'accessories',
    price: 490,
    description:
      'Slim bi-fold wallet crafted from fine-weave laminated jute and natural cotton trim, with four card slots and full-length Taka note compartment.',
    details: {
      material: 'Fine-weave laminated jute, organic cotton binding',
      dimensions: '11.5 cm × 9.2 cm (folded)',
      care: 'Wipe gently with dry or lightly damp cloth.',
    },
    artisanNote:
      'Precision-stitched by skilled leather-free accessory makers in Dhaka.',
    images: [IMG.wallet, IMG.wallet, IMG.wallet],
    tags: ['wallet', 'minimalist', 'pocket', 'gift'],
    stock: 25,
    rating: 4.6,
    reviewCount: 21,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'deshi-14',
    slug: 'tangail-zipper-pouch',
    name: 'Tangail Everyday Zipper Pouch',
    category: 'accessories',
    price: 420,
    compareAtPrice: 500,
    description:
      'Versatile multipurpose pouch for cables, stationery, or skincare essentials. Structured golden jute shell with smooth cotton interior.',
    details: {
      material: 'Handwoven jute exterior, unbleached cotton lining, brass zip',
      dimensions: '22 cm × 13 cm × 6 cm',
      care: 'Spot clean only.',
    },
    artisanNote:
      'Produced in collaboration with women weavers in Tangail.',
    images: [IMG.pouch, IMG.pouch, IMG.pouch],
    tags: ['pouch', 'organizer', 'travel', 'stationery'],
    stock: 40,
    rating: 4.8,
    reviewCount: 33,
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
  },
  {
    id: 'deshi-15',
    slug: 'savar-yoga-mat-bag',
    name: 'Savar Yoga Mat Carrier',
    category: 'accessories',
    price: 1350,
    description:
      'Full-zip cylindrical yoga mat bag with breathable woven jute ventilation, outer pocket for keys and phone, and wide cotton shoulder strap.',
    details: {
      material: 'Breathable twill jute, heavy cotton webbing strap',
      dimensions: '70 cm length × 16 cm diameter',
      care: 'Air out after practice; spot clean gently.',
    },
    artisanNote:
      'Hand-finished in Savar by our wellness accessories workshop.',
    images: [IMG.yogaBag, IMG.yogaBag, IMG.yogaBag],
    tags: ['yoga', 'wellness', 'mat bag', 'fitness'],
    stock: 11,
    rating: 4.9,
    reviewCount: 18,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'deshi-16',
    slug: 'rangpur-woven-keychain',
    name: 'Rangpur Braided Keychain',
    category: 'accessories',
    price: 250,
    description:
      'Tactile hand-knotted jute cord fob on an antique brass split ring—lightweight, easy to spot inside a tote, and completely plastic-free.',
    details: {
      material: '3-strand hand-twisted jute cord, solid brass clasp',
      dimensions: '14 cm total length',
      care: 'Keep dry; trim loose stray fibres cleanly if needed.',
    },
    artisanNote:
      'Made from zero-waste offcut jute cords by Rangpur apprentices.',
    images: [IMG.keychain, IMG.keychain, IMG.keychain],
    tags: ['keychain', 'gift', 'zero waste', 'accessory'],
    stock: 60,
    rating: 4.8,
    reviewCount: 44,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'deshi-17',
    slug: 'dhaka-notebook-cover',
    name: 'Dhaka A5 Notebook Cover',
    category: 'accessories',
    price: 680,
    description:
      'Refillable A5 journal sleeve wrapped in crisp unbleached jute with an elastic pen loop and ribbon bookmark. Includes one 160-page recycled notebook.',
    details: {
      material: 'Fine woven jute, recycled paper A5 insert included',
      dimensions: '22 cm × 16 cm (fits standard A5 notebooks)',
      care: 'Wipe gently with a dry cloth.',
    },
    artisanNote:
      'Bound in collaboration with independent bookbinders in Old Dhaka.',
    images: [IMG.notebook, IMG.notebook, IMG.notebook],
    tags: ['notebook', 'journal', 'stationery', 'desk'],
    stock: 16,
    rating: 4.9,
    reviewCount: 25,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'deshi-18',
    slug: 'ariyal-reusable-shopping-bag',
    name: 'Ariyal Foldable Shopping Bag',
    category: 'everyday-essentials',
    price: 520,
    description:
      'Lightweight yet remarkably strong reusable grocery bag that folds flat into your handbag or car glovebox. Replaces hundreds of single-use plastic bags.',
    details: {
      material: 'Unlaminated breathable golden jute & cotton border',
      dimensions: '36 cm × 40 cm × 12 cm',
      care: 'Shake clean and hang to dry.',
    },
    artisanNote:
      'Woven by rural mothers in Munshiganj’s Ariyal Beel region.',
    images: [IMG.toteForest, IMG.toteForest, IMG.toteForest],
    tags: ['shopping bag', 'reusable', 'zero plastic', 'grocery'],
    stock: 48,
    rating: 4.9,
    reviewCount: 73,
    isNew: false,
    isBestSeller: true,
    isFeatured: false,
  },
  {
    id: 'deshi-19',
    slug: 'narayanganj-lunch-bag',
    name: 'Narayanganj Everyday Lunch Tote',
    category: 'everyday-essentials',
    price: 750,
    compareAtPrice: 880,
    description:
      'Structured wide-base lunch carrier built to keep tiffin boxes upright on Dhaka commutes, lined with wipeable food-safe cotton canvas.',
    details: {
      material: 'Thick laminated jute, wipe-clean cotton canvas interior',
      dimensions: '25 cm × 22 cm × 16 cm',
      care: 'Wipe interior after each use and air dry open.',
    },
    artisanNote:
      'Crafted in Narayanganj, Bangladesh’s historic jute river-port city.',
    images: [IMG.lunchTote, IMG.lunchTote, IMG.lunchTote],
    tags: ['lunch bag', 'office', 'commute', 'tiffin'],
    stock: 22,
    rating: 4.8,
    reviewCount: 41,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
  },
  {
    id: 'deshi-20',
    slug: 'monpura-bottle-utility-holder',
    name: 'Monpura Bottle & Utility Holder',
    category: 'everyday-essentials',
    price: 580,
    description:
      'Twin-compartment or single-insulated woven bottle carrier with braided top handles—keeps glass flasks protected on picnics, walks, and gifting.',
    details: {
      material: 'Braided golden jute with cushioned base',
      dimensions: '28 cm × 18 cm × 10 cm',
      care: 'Spot clean and dry upright.',
    },
    artisanNote:
      'Hand-plaited by coastal artisan families using resilient sun-dried fibre.',
    images: [IMG.bottleTotes, IMG.bottleTotes, IMG.bottleTotes],
    tags: ['bottle holder', 'utility', 'picnic', 'gift'],
    stock: 3, // Low stock to trigger Admin low-stock alert!
    rating: 4.7,
    reviewCount: 15,
    isNew: false,
    isBestSeller: false,
    isFeatured: false,
  },
];
