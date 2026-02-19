
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    class C7 {

    }
FuzzerInjectionPoint(4);
    C7.bind();
FuzzerInjectionPoint(5);
    try { new Number(512); } catch (e) {}
FuzzerInjectionPoint(6);
    const v12 = Math.log10(Math);
FuzzerInjectionPoint(7);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(8);
        return a14;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f13(f13, C7, v12);
FuzzerInjectionPoint(11);
    let [v18,v19,v20,v21] = "flatMap";
FuzzerInjectionPoint(12);
    v20 == v20;
FuzzerInjectionPoint(13);
    const v23 = typeof 227;
FuzzerInjectionPoint(14);
    ("function")[6];
FuzzerInjectionPoint(15);
    v23 === "function";
FuzzerInjectionPoint(16);
    return "flatMap";
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3(227, "flatMap", 227);
FuzzerInjectionPoint(19);
f3(512, 227, 512);
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(21);
f3();