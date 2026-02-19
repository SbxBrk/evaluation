
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = a1(); } catch (e) {}
FuzzerInjectionPoint(4);
    class C7 {

        [-9.521207875040702] = -5.0;

        [-5.0];

    }
FuzzerInjectionPoint(8);
    const v8 = new C7();
FuzzerInjectionPoint(9);
    class C9 extends C7 {

        constructor(a11, a12, a13) {
FuzzerInjectionPoint(11);
            super();
FuzzerInjectionPoint(12);
            super[a13] = a13;
FuzzerInjectionPoint(13);
            const v15 = { ...arguments };
FuzzerInjectionPoint(14);
        }

    }
FuzzerInjectionPoint(16);
    new C9(v8, -5.0, -9.521207875040702);
FuzzerInjectionPoint(17);
    new C9(a2, -9.521207875040702, v4);
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0(f0);