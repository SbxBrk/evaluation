
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    a1 ?? a1;
FuzzerInjectionPoint(3);
    a2 ?? a2;
FuzzerInjectionPoint(4);
    const v6 = {};
FuzzerInjectionPoint(5);
    const v7 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(6);
    function f8(a9, a10) {
FuzzerInjectionPoint(7);
        return a10;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v7.toString = f8;
FuzzerInjectionPoint(10);
    v6[1];
FuzzerInjectionPoint(11);
    class C12 {

    }
FuzzerInjectionPoint(13);
    function f13() {
FuzzerInjectionPoint(14);
        return C12;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    const v14 = [f0,f0,f0,f0,f0];
FuzzerInjectionPoint(17);
    class C15 extends f13 {

        static 268435441 = v14;

    }
FuzzerInjectionPoint(20);
    const v16 = { __proto__: C12 };
FuzzerInjectionPoint(21);
    return a2;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
const v18 = f0(f0, f0, f0);
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(26);
f0(v18, f0, v18);