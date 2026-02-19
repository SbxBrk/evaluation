
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static #n(a4, a5) {
FuzzerInjectionPoint(3);
        const v9 = new BigUint64Array();
FuzzerInjectionPoint(4);
        class C11 extends v9.constructor {

        }
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
class C15 {

}
FuzzerInjectionPoint(10);
function f16() {
FuzzerInjectionPoint(11);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(12);
        const v18 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(13);
        try { v18.forEach(C15); } catch (e) {}
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f16();
FuzzerInjectionPoint(17);
class C21 {

}
FuzzerInjectionPoint(19);
f16();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(21);
f16();