
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 3;
FuzzerInjectionPoint(2);
const v2 = v1--;
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    a6 ?? a6;
FuzzerInjectionPoint(5);
    typeof -1000000000.0 === "string";
FuzzerInjectionPoint(6);
    let v12 = 9223372036854775807;
FuzzerInjectionPoint(7);
    const v14 = v12 - 4.0;
FuzzerInjectionPoint(8);
    v12--;
FuzzerInjectionPoint(9);
    Math.sqrt(v14);
FuzzerInjectionPoint(10);
    Array.name;
FuzzerInjectionPoint(11);
    const v20 = new Array(v1);
FuzzerInjectionPoint(12);
    v20[103] = -0.0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v22 = f3();
FuzzerInjectionPoint(15);
f3(v1, -1000000000.0, v2);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3(v22, v1, v22);
FuzzerInjectionPoint(18);