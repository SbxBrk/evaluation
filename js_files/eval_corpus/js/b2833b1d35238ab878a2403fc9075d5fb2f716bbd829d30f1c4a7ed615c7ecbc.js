
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(3);
    class C3 {

    }
FuzzerInjectionPoint(5);
    function f4(a5, a6) {
FuzzerInjectionPoint(6);
        a5.isPrototypeOf(a5);
FuzzerInjectionPoint(7);
        a5[16] = a5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f4(C3);
FuzzerInjectionPoint(10);
    class C9 {

        constructor(a11, a12) {
FuzzerInjectionPoint(12);
            this.e(v2);
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(14);
            f4(this);
FuzzerInjectionPoint(15);
        }

        e = f4;

    }
FuzzerInjectionPoint(18);
    new C9();
FuzzerInjectionPoint(19);
    new C9();
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
f1();