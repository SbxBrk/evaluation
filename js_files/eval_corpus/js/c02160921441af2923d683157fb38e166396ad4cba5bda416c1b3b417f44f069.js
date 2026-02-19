
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.g = a5;
FuzzerInjectionPoint(4);
    this.b = a6;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F3(4.0, 2.0);
FuzzerInjectionPoint(7);
new F3(4.0, -447.26600510221795);
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    const v12 = new F3(F3);
FuzzerInjectionPoint(11);
    v7[2147483647] = f9;
FuzzerInjectionPoint(12);
    v12.g += 3975;
FuzzerInjectionPoint(13);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(14);
        const v14 = v10[v13];
FuzzerInjectionPoint(15);
        const v15 = { h: v14 };
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return F3;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f9();
FuzzerInjectionPoint(20);
f9();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(22);
f9();
FuzzerInjectionPoint(23);