
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
        const v8 = [v5[v6]];
FuzzerInjectionPoint(9);
        v5[undefined] = C1;
FuzzerInjectionPoint(10);
        gc(undefined);
FuzzerInjectionPoint(11);
        v8[0] = v8;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return undefined;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(18);
f4();