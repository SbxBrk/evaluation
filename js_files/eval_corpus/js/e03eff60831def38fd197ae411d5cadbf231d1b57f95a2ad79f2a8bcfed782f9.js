
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.6605149937330983;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
        a5 >>> a5;
FuzzerInjectionPoint(8);
        const v9 = a5 ?? a5;
FuzzerInjectionPoint(9);
        v9 ?? v9;
FuzzerInjectionPoint(10);
        return v0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4(v0);
FuzzerInjectionPoint(13);
    const v13 = ("async").length;
FuzzerInjectionPoint(14);
    class C14 {

        [C2] = f4;

    }
FuzzerInjectionPoint(17);
    return v13;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();