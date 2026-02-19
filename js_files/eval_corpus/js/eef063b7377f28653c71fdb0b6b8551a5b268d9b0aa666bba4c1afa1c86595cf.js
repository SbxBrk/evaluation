
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new Float32Array(4096);
FuzzerInjectionPoint(2);
Date();
FuzzerInjectionPoint(3);
[Date,"-1073741824",Uint16Array,255];
FuzzerInjectionPoint(4);
[64,v5,Date];
FuzzerInjectionPoint(5);
class C12 {

    static [Float32Array] = Date;

    7;

    #e = "AH";

    #d = Date;

    static [64] = 255;

}
FuzzerInjectionPoint(12);
C12.e = C12;
FuzzerInjectionPoint(13);
const v13 = /abc?/musg;
FuzzerInjectionPoint(14);
const v14 = /W/dsgi;
FuzzerInjectionPoint(15);
const v15 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(16);
function f16(a17, a18) {
FuzzerInjectionPoint(17);
    const v19 = a17.flags;
FuzzerInjectionPoint(18);
    v19.blink();
FuzzerInjectionPoint(19);
    const v21 = v19.fixed();
FuzzerInjectionPoint(20);
    Math.exp();
FuzzerInjectionPoint(21);
    Date.UTC();
FuzzerInjectionPoint(22);
    v21[3];
FuzzerInjectionPoint(23);
    const v28 = {};
FuzzerInjectionPoint(24);
    v28.a = v28;
FuzzerInjectionPoint(25);
    v28.constructor;
FuzzerInjectionPoint(26);
    function F30(a32, a33, a34) {
FuzzerInjectionPoint(27);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
        const v35 = this.constructor;
FuzzerInjectionPoint(29);
        try { new v35(a18, a33, a17); } catch (e) {}
FuzzerInjectionPoint(30);
        a32 ?? a32;
FuzzerInjectionPoint(31);
        a34 ?? a34;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    try { F30.bind(); } catch (e) {}
FuzzerInjectionPoint(34);
    const v40 = new F30();
FuzzerInjectionPoint(35);
    v40.constructor;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f16(v14);
FuzzerInjectionPoint(38);
f16(v13);
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(40);
f16(v15);