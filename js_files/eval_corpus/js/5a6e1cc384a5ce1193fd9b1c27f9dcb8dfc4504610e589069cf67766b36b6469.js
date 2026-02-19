
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        return 9n;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    v1.valueOf = f2;
FuzzerInjectionPoint(7);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
        v1 != v1[v5];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);