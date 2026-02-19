
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    try { C3.call(); } catch (e) {}
FuzzerInjectionPoint(5);
    for (let i7 = 0, i8 = 10;

        i8;

        (() => {
FuzzerInjectionPoint(8);
            i7++ >= "x2Ik";
FuzzerInjectionPoint(9);
            let v13 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(10);
            i8--;
FuzzerInjectionPoint(11);
        })()) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return "x2Ik";
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v17 = f1("x2Ik");
FuzzerInjectionPoint(16);
f1("x2Ik");
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(18);
f1(v17);