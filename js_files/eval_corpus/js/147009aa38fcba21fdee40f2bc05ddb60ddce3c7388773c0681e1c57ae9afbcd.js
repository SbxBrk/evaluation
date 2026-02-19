
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
class C1 {

    #c = v0;

    constructor() {
FuzzerInjectionPoint(5);
        const v3 = v0[6];
FuzzerInjectionPoint(6);
        try {
FuzzerInjectionPoint(7);
            function f4() {
FuzzerInjectionPoint(8);
                return f4;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            f4();
FuzzerInjectionPoint(11);
            %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
            v3.#c;
FuzzerInjectionPoint(13);
        } catch(e7) {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C1();
FuzzerInjectionPoint(18);
new C1();
FuzzerInjectionPoint(19);
new C1();
FuzzerInjectionPoint(20);
function f11(a12) {
FuzzerInjectionPoint(21);
    class C14 {

    }
FuzzerInjectionPoint(23);
    class C15 extends C14 {

        static ["d"];

    }
FuzzerInjectionPoint(26);
    function f16(a17, a18) {
FuzzerInjectionPoint(27);
        const v19 = { ...a17, c: C15 };
FuzzerInjectionPoint(28);
        return f16;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    f16(C15);
FuzzerInjectionPoint(31);
    f16();
FuzzerInjectionPoint(32);
    return a12;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f11(f11(v0));