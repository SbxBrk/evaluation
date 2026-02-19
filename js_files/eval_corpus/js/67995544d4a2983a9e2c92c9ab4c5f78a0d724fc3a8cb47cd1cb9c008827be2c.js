
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    m(a3, a4) {
FuzzerInjectionPoint(3);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
            const v12 = 128 ** ("-767161113" >> "-767161113");
FuzzerInjectionPoint(5);
            class C13 {

            }
FuzzerInjectionPoint(7);
            const v14 = { __proto__: C13, c: a7, d: v12 };
FuzzerInjectionPoint(8);
            return f5;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        const v15 = f5();
FuzzerInjectionPoint(11);
        const v16 = f5(this, Float32Array);
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(13);
        v15();
FuzzerInjectionPoint(14);
        v16();
FuzzerInjectionPoint(15);
        v16();
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
const v20 = new C1();
FuzzerInjectionPoint(19);
const v21 = v20.m();
FuzzerInjectionPoint(20);
class C22 extends C1 {

}
FuzzerInjectionPoint(22);
const v23 = new C22();
FuzzerInjectionPoint(23);
v23.m(Float32Array, v23, C22, v21, v20);