
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[1073741824,-26384,-65535,-33098928,12,11,-536870912];
FuzzerInjectionPoint(2);
const v3 = new BigUint64Array(1594);
FuzzerInjectionPoint(3);
v3.byteOffset = v3;
FuzzerInjectionPoint(4);
Uint16Array.g = Uint16Array;
FuzzerInjectionPoint(5);
Uint16Array.c = Uint16Array;
FuzzerInjectionPoint(6);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(7);
    a7 ?? a7;
FuzzerInjectionPoint(8);
    a8 ?? a8;
FuzzerInjectionPoint(9);
    a7 ?? a7;
FuzzerInjectionPoint(10);
    a8 ?? a8;
FuzzerInjectionPoint(11);
    a9 ?? a9;
FuzzerInjectionPoint(12);
    const v15 = a7 ?? a7;
FuzzerInjectionPoint(13);
    v15 ?? v15;
FuzzerInjectionPoint(14);
    const v17 = a8 ?? a8;
FuzzerInjectionPoint(15);
    v17 ?? v17;
FuzzerInjectionPoint(16);
    const v19 = {};
FuzzerInjectionPoint(17);
    v19.c = v19;
FuzzerInjectionPoint(18);
    const v20 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(19);
    try { v20.values(); } catch (e) {}
FuzzerInjectionPoint(20);
    function f22(a23, a24) {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    v20.toString = f22;
FuzzerInjectionPoint(23);
    const v25 = v19[1];
FuzzerInjectionPoint(24);
    v25 ?? v25;
FuzzerInjectionPoint(25);
    const v27 = v25 ?? v25;
FuzzerInjectionPoint(26);
    v27 ?? v27;
FuzzerInjectionPoint(27);
    class C29 {

    }
FuzzerInjectionPoint(29);
    function f30() {
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    [f6,f6,f6,f6,f6];
FuzzerInjectionPoint(32);
    class C32 extends f30 {

    }
FuzzerInjectionPoint(34);
    const v34 = ({ __proto__: C29 })?.call;
FuzzerInjectionPoint(35);
    let v35;
FuzzerInjectionPoint(36);
    try { v35 = v34(C32); } catch (e) {}
FuzzerInjectionPoint(37);
    v35 ?? v35;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f6();
FuzzerInjectionPoint(40);
const v38 = f6(f6, f6, f6);
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(42);
f6(v38, f6, v38);