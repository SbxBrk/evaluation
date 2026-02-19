
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(15);
FuzzerInjectionPoint(2);
4 & 4;
FuzzerInjectionPoint(3);
new Uint8Array(4);
FuzzerInjectionPoint(4);
Int16Array.prototype;
FuzzerInjectionPoint(5);
new Int16Array(4);
FuzzerInjectionPoint(6);
const v11 = /((?: foo )SCf\xf0\x9f\x92\xa9\ud808\udf45*Q?)/musg;
FuzzerInjectionPoint(7);
v11.a = v11;
FuzzerInjectionPoint(8);
const v12 = /(?=.)/uy;
FuzzerInjectionPoint(9);
v12.lastIndex = v12;
FuzzerInjectionPoint(10);
v12.a = v12;
FuzzerInjectionPoint(11);
/7(?<a>.)/musiy;
FuzzerInjectionPoint(12);
const v14 = [-128,129,10,-65536,33230,-14,-890206621,-2112387152,1073741824];
FuzzerInjectionPoint(13);
v14.f = v14;
FuzzerInjectionPoint(14);
[129,256,-1024,-9007199254740991,-14];
FuzzerInjectionPoint(15);
const v17 = ([-16,256,-14,512,-58833,-13,4])[4];
FuzzerInjectionPoint(16);
v17 >>> v17;
FuzzerInjectionPoint(17);
function f19() {
FuzzerInjectionPoint(18);
    const v20 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(19);
    try { v20.at(v20); } catch (e) {}
FuzzerInjectionPoint(20);
    for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(21);
        Uint32Array.e = Uint32Array;
FuzzerInjectionPoint(22);
        f19.BYTES_PER_ELEMENT = Uint32Array;
FuzzerInjectionPoint(23);
        const v24 = v20[v22];
FuzzerInjectionPoint(24);
        v24 & v24;
FuzzerInjectionPoint(25);
        const v26 = v24 & v24;
FuzzerInjectionPoint(26);
        v26 / v26;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    return v20;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f19();
FuzzerInjectionPoint(31);
f19();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(33);
f19();
FuzzerInjectionPoint(34);