
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    for (let [v5,v6,,v7] of "map") {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    function f9(a10) {
FuzzerInjectionPoint(5);
        return f9;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v12 = Array(a4).map(f9);
FuzzerInjectionPoint(8);
    class C13 {

        constructor(a15, a16) {
FuzzerInjectionPoint(10);
            -f9;
FuzzerInjectionPoint(11);
        }

    }
FuzzerInjectionPoint(13);
    return v12;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
class C18 extends f1 {

}
FuzzerInjectionPoint(17);
new C18();
FuzzerInjectionPoint(18);
const v20 = new C18();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1(v20, C18, f1);