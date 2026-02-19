
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    const v7 = a5.toString(Int8Array, a5, a5);
FuzzerInjectionPoint(8);
    const v9 = [1.7822629079210675e+308];
FuzzerInjectionPoint(9);
    Reflect.preventExtensions(Int8Array);
FuzzerInjectionPoint(10);
    const v12 = [];
FuzzerInjectionPoint(11);
    const v13 = v9.indexOf;
FuzzerInjectionPoint(12);
    v13.toString();
FuzzerInjectionPoint(13);
    const v15 = Reflect.apply(v13, 129, v12);
FuzzerInjectionPoint(14);
    const v16 = v15 <= v15;
FuzzerInjectionPoint(15);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(16);
    const v18 = v7[2];
FuzzerInjectionPoint(17);
    v18.replace(129);
FuzzerInjectionPoint(18);
    v18.charCodeAt(v16);
FuzzerInjectionPoint(19);
    return f4;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f4(f0);
FuzzerInjectionPoint(22);
f4(C3);
FuzzerInjectionPoint(23);
class C23 {

    constructor(a25, a26) {
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(26);
        f4(this);
FuzzerInjectionPoint(27);
    }

}
FuzzerInjectionPoint(29);
new C23(f0, Int8Array);