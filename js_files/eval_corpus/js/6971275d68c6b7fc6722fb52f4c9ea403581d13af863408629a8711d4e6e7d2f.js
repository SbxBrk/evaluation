
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    a4 ?? a4;
FuzzerInjectionPoint(3);
    a5 ?? a5;
FuzzerInjectionPoint(4);
    let v8 = 4294967297;
FuzzerInjectionPoint(5);
    let v9 = "function";
FuzzerInjectionPoint(6);
    let v10;
FuzzerInjectionPoint(7);
    try { v10 = v9.slice(); } catch (e) {}
FuzzerInjectionPoint(8);
    try { v10.substring(v8); } catch (e) {}
FuzzerInjectionPoint(9);
    try { ("xvnXh").lastIndexOf("number"); } catch (e) {}
FuzzerInjectionPoint(10);
    let [,,v14] = v10;
FuzzerInjectionPoint(11);
    v8 = 22676;
FuzzerInjectionPoint(12);
    const t10 = /kbiW/mvg;
FuzzerInjectionPoint(13);
    t10[268435440] = "m";
FuzzerInjectionPoint(14);
    v9--;
FuzzerInjectionPoint(15);
    const v18 = { [a4]: 4.0 };
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3("number", f3);
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
class C21 {

    constructor(a23, a24) {
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(22);
        f3();
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
new C21(4.0, "number");
FuzzerInjectionPoint(26);
new C21();