
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v2 = v1.toReversed();
FuzzerInjectionPoint(4);
    const v3 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
        v2.push(v3);
FuzzerInjectionPoint(7);
        const v6 = { __proto__: v2 };
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return v1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);