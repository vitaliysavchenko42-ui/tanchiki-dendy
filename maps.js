// Карты 26×26. Первые три — классические. Остальные задаются блоками 2×2 клетки:
// каждый символ строки — один блок 2×2. . пусто, B кирпич, S сталь, W вода, F лес, I лёд.
const MAPS=[
['..........................','..........................','..BB..BB..BB..BB..BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..BBSSBB..BB..BB..','..BB..BB..BBSSBB..BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..........BB..BB..','..........BBBBBB..........','..BB..BB..........BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..BBWWBB..BB..BB..','..BB..BB..BBWWBB..BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..BB..BB..BB..BB..','..BB..BB..........BB..BB..','..........BB..BB..........','..BBBB....BB..BB....BBBB..','..BBBB....BB..BB....BBBB..','...........BBB...........','...........BEB...........'],
['..........................','..........................','..BB..BB..........BB..BB..','..BB..BB..........BB..BB..','..BB..BB..BBBBBB..BB..BB..','..BB..BB..B....B..BB..BB..','..BB......B.SS.B......BB..','..BB......B.SS.B......BB..','..........B....B..........','..BBBBBB..B....B..BBBBBB..','..B....B..BBBBBB..B....B..','..B.WW.B..........B.WW.B..','..B.WW.B..SSSSSS..B.WW.B..','..B.WW.B..........B.WW.B..','..B....B..BBBBBB..B....B..','..BBBBBB..B....B..BBBBBB..','..........B....B..........','..BB..BB..B.SS.B..BB..BB..','..BB..BB..B.SS.B..BB..BB..','..BB..BB..BBBBBB..BB..BB..','..BB..BB..........BB..BB..','..BB..BB..........BB..BB..','..........BB..BB..........','..BBBBBB..BB..BB..BBBBBB..','...........BBB...........','...........BEB...........'],
['..........................','..........................','....BB....BB..BB....BB....','....BB....BB..BB....BB....','..BBBBBB..BB..BB..BBBBBB..','..B....B..........B....B..','..B.SS.B..BBBBBB..B.SS.B..','..B.SS.B..B....B..B.SS.B..','..........B.FF.B..........','..BB..BB..B.FF.B..BB..BB..','..BB..BB..B....B..BB..BB..','..BB..BB..BBBBBB..BB..BB..','..........WWWWWW..........','..SSSS.....WWWW.....SSSS..','..........BB..BB..........','..BBBBBB..BB..BB..BBBBBB..','..B....B..........B....B..','..B.II.B..BB..BB..B.II.B..','..B.II.B..BB..BB..B.II.B..','..B....B..........B....B..','..BBBBBB..BB..BB..BBBBBB..','..........BB..BB..........','....BB....BB..BB....BB....','....BB....BB..BB....BB....','...........BBB...........','...........BEB...........']
];

const RAW_MAPS=[
['.............','..FFF...FFF..','B.B.B...B.B.B','.FF.BBBBB.FF.','BBB.FFFFF.BBB','B.FFSSSFF.B..','...FBBBBBF...','BB.F.SSS.F.BB','..B.FF.FF.B..','BBB..SSS..BBB','B.B.B.....B.B','.B...BBB...B.','.............'],
['.............','BB.BB.BB.BB.B','..BBBBBBBBB..','BB.WWWWWWW.BB','BB.WWWWWWW.BB','...WWWWWWW...','SS.WWW.WWW.SS','...WWWWWWW...','BB.WWWWWWW.BB','BB.WWWWWWW.BB','..BBBBBBBBB..','.B...BBB...B.','.............'],
['.............','BBIIIIIIIIIBB','BIIBBBBBBBIIB','IIIBIIIIIBIII','IIIIIISIIIIII','BIIIBBBBBIIIB','IIIIIIWIIIIII','BIIIBBBBBIIIB','IIIIIISIIIIII','BIIBBBBBBBIIB','BBIIIIIIIIIBB','.B...BBB...B.','.............'],
['.............','B.B.B.B.B.B.B','BBBSSSSSSSBBB','B.BBB.B.BBB.B','B.S.B.B.B.S.B','...B.BBB.B...','SSS.F.F.F.SSS','...B.BBB.B...','B.S.B.B.B.S.B','B.BBB.B.BBB.B','BBBSSSSSSSBBB','.B...SSS...B.','.............'],
['.............','B.BBBBBBBBB.B','B.B.........B','B.B.BBBBBBB.B','B...B.....B.B','BBB.B.BBB.B.B','S.....S.....S','B.BBB.B.BBB.B','B.B...B...B.B','B.BBBBBBBBB.B','B.B.........B','.B...BBB...B.','.............'],
['.............','....BBBBB....','....B...B....','BBBB.B.B.BBBB','S...B.....B.S','B...B.....B.B','BBBB.SSS.BBBB','..B...W...B..','BBBB.SSS.BBBB','B...B.....B.B','B.....F.....B','.B...BBB...B.','.............'],
['.............','BB.........BB','BB.SSS.SSS.BB','..B.......B..','BB.WWW.WWW.BB','BB.W.....W.BB','..B.BBBBB.B..','BB...FFF...BB','..B.BBBBB.B..','BB.W.....W.BB','BB.WWW.WWW.BB','.B...BBB...B.','.............']
];

// Превращает строку блоков в поле 26×26; базу и её защиту ставим всегда в одном месте.
function expandMap(rows){
  const out=[];
  for(let i=0;i<13;i++){
    const row=(rows[i]||'').padEnd(13,'.').slice(0,13).split('').map(c=>c+c).join('');
    out.push(row,row);
  }
  out[24]='.'.repeat(11)+'BBB'+'.'.repeat(12);
  out[25]='.'.repeat(11)+'BEB'+'.'.repeat(12);
  return out;
}
MAPS.push(...RAW_MAPS.map(expandMap));
