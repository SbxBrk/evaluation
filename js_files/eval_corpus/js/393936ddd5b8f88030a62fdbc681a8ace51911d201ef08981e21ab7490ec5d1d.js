
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v7 = this?.constructor;
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try { v8 = new v7(-15); } catch (e) {}
FuzzerInjectionPoint(6);
    try { a5.valueOf(F3, "1108178614", v8, -15); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F3("1108178614");
FuzzerInjectionPoint(9);
new F3();
FuzzerInjectionPoint(10);
function f12() {
FuzzerInjectionPoint(11);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(12);
        let v14 = 2147483647;
FuzzerInjectionPoint(13);
        const v15 = v14--;
FuzzerInjectionPoint(14);
        v15 & v15;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    undefined - undefined;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f12();
FuzzerInjectionPoint(19);
f12();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(21);
f12();
FuzzerInjectionPoint(22);