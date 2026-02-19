
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        function f7() {
FuzzerInjectionPoint(7);
            const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
            for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(9);
                const v10 = v8[v9];
FuzzerInjectionPoint(10);
                v10 + v10;
FuzzerInjectionPoint(11);
                delete v8[v10];
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            return v8;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f7();
FuzzerInjectionPoint(16);
        f7();
FuzzerInjectionPoint(17);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(18);
        f7();
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C1();