
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 4294967297;
FuzzerInjectionPoint(3);
    let v6 = "function";
FuzzerInjectionPoint(4);
    let v7;
FuzzerInjectionPoint(5);
    try { v7 = v6.slice(v6); } catch (e) {}
FuzzerInjectionPoint(6);
    const v9 = v4 >>> v7;
FuzzerInjectionPoint(7);
    v6.f = v7;
FuzzerInjectionPoint(8);
    try { new v7("xvnXh", v9, 128, "xvnXh"); } catch (e) {}
FuzzerInjectionPoint(9);
    let [,,v11] = v7;
FuzzerInjectionPoint(10);
    v4 = 128;
FuzzerInjectionPoint(11);
    ("xvnXh")[3992];
FuzzerInjectionPoint(12);
    const t9 = /kbiW/mvg;
FuzzerInjectionPoint(13);
    t9[268435440] = "m";
FuzzerInjectionPoint(14);
    v6--;
FuzzerInjectionPoint(15);
    const v18 = {

        set e(a17) {
FuzzerInjectionPoint(17);
        },

        [a2]: 4.0,

    };
FuzzerInjectionPoint(20);
    return f1;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v19 = f1();
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
class C21 {

    constructor(a23, a24) {
FuzzerInjectionPoint(26);
        %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(27);
        f1();
FuzzerInjectionPoint(28);
    }

}
FuzzerInjectionPoint(30);
new C21(4.0, v19);
FuzzerInjectionPoint(31);
new C21();