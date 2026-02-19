
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1024];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v2[0];
FuzzerInjectionPoint(5);
    v2.constructor = f1;
FuzzerInjectionPoint(6);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
        v2.push(v0);
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f6(a7) {
FuzzerInjectionPoint(10);
        const v8 = { __proto__: v2 };
FuzzerInjectionPoint(11);
        return f6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f6(v2);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);