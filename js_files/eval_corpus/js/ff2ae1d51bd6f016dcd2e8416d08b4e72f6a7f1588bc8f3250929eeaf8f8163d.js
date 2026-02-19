
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -1327562061;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = 51639;
FuzzerInjectionPoint(5);
function f3() {
FuzzerInjectionPoint(6);
    return {};
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
let v5 = f3();
FuzzerInjectionPoint(9);
v5.toString = f1;
FuzzerInjectionPoint(10);
function f6() {
FuzzerInjectionPoint(11);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(12);
    v2 = -1671812276;
FuzzerInjectionPoint(13);
    v5[-163530867];
FuzzerInjectionPoint(14);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(15);
        const v12 = v8[v11];
FuzzerInjectionPoint(16);
        v5--;
FuzzerInjectionPoint(17);
        [v12];
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return -1671812276;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f6();
FuzzerInjectionPoint(22);
f6();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(24);
f6();
FuzzerInjectionPoint(25);