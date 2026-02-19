
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    let v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        let v10 = 16n >> 16n;
FuzzerInjectionPoint(7);
        v10--;
FuzzerInjectionPoint(8);
        ("execution").anchor().trimStart();
FuzzerInjectionPoint(9);
        v7[v8];
FuzzerInjectionPoint(10);
        v7++;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(16);
f6();
FuzzerInjectionPoint(17);