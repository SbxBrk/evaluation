
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = new F2();
FuzzerInjectionPoint(5);
("toString")[7];
FuzzerInjectionPoint(6);
const v7 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(7);
const v8 = v4.__proto__;
FuzzerInjectionPoint(8);
for (let i10 = 0; i10 < 9; i10++) {
FuzzerInjectionPoint(9);
    const v16 = v7.multiline;
FuzzerInjectionPoint(10);
    v16 && v16;
FuzzerInjectionPoint(11);
    let v18;
FuzzerInjectionPoint(12);
    try { v18 = v8(i10); } catch (e) {}
FuzzerInjectionPoint(13);
    i10 = v18;
FuzzerInjectionPoint(14);
    try { v18("boolean", v18, v18); } catch (e) {}
FuzzerInjectionPoint(15);
    let v20;
FuzzerInjectionPoint(16);
    try { v20 = v18(v4, v16); } catch (e) {}
FuzzerInjectionPoint(17);
    v20 ?? v20;
FuzzerInjectionPoint(18);
    const v22 = ("toString")[v18];
FuzzerInjectionPoint(19);
    v22 ?? v22;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v24 = [65536,9007199254740992,56864,-13,-2037670161];
FuzzerInjectionPoint(22);
let v25;
FuzzerInjectionPoint(23);
try { v25 = v24.every("boolean"); } catch (e) {}
FuzzerInjectionPoint(24);
try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(25);
127 << 127;
FuzzerInjectionPoint(26);
const v34 = new Int8Array(1293);
FuzzerInjectionPoint(27);
const v35 = v34.join(v25);
FuzzerInjectionPoint(28);
const v38 = [-9.281820383163979,-844.3088521549797,2.0,-2.220446049250313e-16,0.6395567114098742];
FuzzerInjectionPoint(29);
try { v38.reduceRight(v35); } catch (e) {}
FuzzerInjectionPoint(30);