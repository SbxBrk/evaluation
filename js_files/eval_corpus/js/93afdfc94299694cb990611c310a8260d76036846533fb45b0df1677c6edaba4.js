
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f24(a25) {
FuzzerInjectionPoint(2);
    const v26 = {};
FuzzerInjectionPoint(3);
    class C27 {

        static {
FuzzerInjectionPoint(5);
            eval();
FuzzerInjectionPoint(6);
        }

    }
FuzzerInjectionPoint(8);
    function f32() {
FuzzerInjectionPoint(9);
        return Uint8ClampedArray;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    function f33(a34) {
FuzzerInjectionPoint(12);
        return a34;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v35 = {};
FuzzerInjectionPoint(15);
    class C36 {

    }
FuzzerInjectionPoint(17);
    const v37 = C36.apply;
FuzzerInjectionPoint(18);
    try { v37(); } catch (e) {}
FuzzerInjectionPoint(19);
    const t18 = C36.constructor;
FuzzerInjectionPoint(20);
    t18();
FuzzerInjectionPoint(21);
    const t19 = -3.368295589687382e+307;
FuzzerInjectionPoint(22);
    t19[0] = -3.368295589687382e+307;
FuzzerInjectionPoint(23);
    const v42 = new Map();
FuzzerInjectionPoint(24);
    v42.get();
FuzzerInjectionPoint(25);
    class C44 {

    }
FuzzerInjectionPoint(27);
    function F45(a47, a48, a49) {
FuzzerInjectionPoint(28);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    return 268435440n;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f24(Int16Array);
FuzzerInjectionPoint(33);
f24();
FuzzerInjectionPoint(34);
%OptimizeFunctionOnNextCall(f24);
FuzzerInjectionPoint(35);
f24(-4294967295);