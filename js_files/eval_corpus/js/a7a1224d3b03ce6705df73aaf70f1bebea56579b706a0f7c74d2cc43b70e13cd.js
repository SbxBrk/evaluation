
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    m(a2, a3) {
FuzzerInjectionPoint(3);
        function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
            const v11 = 128 ** ("-767161113" >> "-767161113");
FuzzerInjectionPoint(5);
            class C12 {

            }
FuzzerInjectionPoint(7);
            const v13 = { __proto__: C12, c: a6, d: v11 };
FuzzerInjectionPoint(8);
            return f4;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v14 = f4();
FuzzerInjectionPoint(11);
        const v15 = f4(this, a2);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
        const t12 = v15();
FuzzerInjectionPoint(14);
        t12();
FuzzerInjectionPoint(15);
        v15();
FuzzerInjectionPoint(16);
        %OptimizeMaglevOnNextCall(v15);
FuzzerInjectionPoint(17);
        v15(this, v14, v14);
FuzzerInjectionPoint(18);
    }

}
FuzzerInjectionPoint(20);
const v20 = new C0();
FuzzerInjectionPoint(21);
v20.m(C0);
FuzzerInjectionPoint(22);
class C22 extends C0 {

}
FuzzerInjectionPoint(24);
const v23 = new C22();
FuzzerInjectionPoint(25);
v23.m(C22);