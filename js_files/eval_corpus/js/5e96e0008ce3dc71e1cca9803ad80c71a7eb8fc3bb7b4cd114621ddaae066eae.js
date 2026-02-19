
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 9007199254740992;
FuzzerInjectionPoint(2);
v2--;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v6 = "matchAll" ^ 0.30562628728635477;
FuzzerInjectionPoint(5);
    const v8 = v2 > v6 ? v2 : v6;
FuzzerInjectionPoint(6);
    ("HJm").lastIndexOf(v8);
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);