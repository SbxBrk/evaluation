
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
const v4 = {};
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    a8.d = a8;
FuzzerInjectionPoint(6);
    a9 / a9;
FuzzerInjectionPoint(7);
    return { ...a8, [a8]: a9 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f6(C3, C3);
FuzzerInjectionPoint(10);
for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(11);
    let v14 = 0;
FuzzerInjectionPoint(12);
    const v17 = new Proxy(v12, { set: f6 });
FuzzerInjectionPoint(13);
    v17.d = v17;
FuzzerInjectionPoint(14);
    v14++;
FuzzerInjectionPoint(15);
    v14 < 9;
FuzzerInjectionPoint(16);
}