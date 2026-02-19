
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Date();
FuzzerInjectionPoint(2);
[-4.550751315894455];
FuzzerInjectionPoint(3);
const v3 = [Infinity,1.40661278197478e+308,254642.44451052486,1000000000000.0];
FuzzerInjectionPoint(4);
[1000000.0,0.7217001634387067,1.7976931348623157e+308,-4.0,-8.488347521773566e+307,-1000000.0,2.1692857674120926e+307,-1000000000.0,-Infinity];
FuzzerInjectionPoint(5);
class C5 extends Date {

    static set e(a7) {
FuzzerInjectionPoint(7);
        Date = a7;
FuzzerInjectionPoint(8);
    }

    #g = v3;

}
FuzzerInjectionPoint(11);
const v8 = new C5();
FuzzerInjectionPoint(12);
function f9() {
FuzzerInjectionPoint(13);
    const v10 = v8 & v8;
FuzzerInjectionPoint(14);
    v8.g;
FuzzerInjectionPoint(15);
    return v10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f12(a13, a14) {
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
function f16(a17) {
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f16.d = Date;
FuzzerInjectionPoint(22);
let v18 = 5;
FuzzerInjectionPoint(23);
function f19() {
FuzzerInjectionPoint(24);
    const v20 = { maxByteLength: v18 };
FuzzerInjectionPoint(25);
    let v22 = undefined >>> undefined;
FuzzerInjectionPoint(26);
    function f23() {
FuzzerInjectionPoint(27);
        return Symbol;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    f23.e = f23;
FuzzerInjectionPoint(30);
    class C24 extends f23 {

    }
FuzzerInjectionPoint(32);
    C24.e = f23;
FuzzerInjectionPoint(33);
    C24.length;
FuzzerInjectionPoint(34);
    C24.e = f12;
FuzzerInjectionPoint(35);
    C24.e = C24;
FuzzerInjectionPoint(36);
    v22++;
FuzzerInjectionPoint(37);
    const v27 = f16(f16);
FuzzerInjectionPoint(38);
    v27 ?? v27;
FuzzerInjectionPoint(39);
    function f29() {
FuzzerInjectionPoint(40);
        for (const v30 in f16) {
FuzzerInjectionPoint(41);
            v27[v30];
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        return v18;
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    f29.arguments = f29;
FuzzerInjectionPoint(46);
    let v32;
FuzzerInjectionPoint(47);
    try { v32 = f29(); } catch (e) {}
FuzzerInjectionPoint(48);
    v32 ?? v32;
FuzzerInjectionPoint(49);
    v18 = v22;
FuzzerInjectionPoint(50);
    return v20;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
f19.name;
FuzzerInjectionPoint(53);
f19();
FuzzerInjectionPoint(54);
f19();
FuzzerInjectionPoint(55);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(56);
f19();