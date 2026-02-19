
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
let v2;
FuzzerInjectionPoint(4);
try { v2 = new C1(); } catch (e) {}
FuzzerInjectionPoint(5);
const v4 = new Set();
FuzzerInjectionPoint(6);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
    const v10 = new Float64Array(Float64Array);
FuzzerInjectionPoint(8);
    v2[134] = v10;
FuzzerInjectionPoint(9);
    const v11 = [0.47449828759740453];
FuzzerInjectionPoint(10);
    const v12 = /abc?/musg;
FuzzerInjectionPoint(11);
    const v13 = /W/dsgi;
FuzzerInjectionPoint(12);
    function f14(a15, a16) {
FuzzerInjectionPoint(13);
        a16 ?? a16;
FuzzerInjectionPoint(14);
        const v18 = { __proto__: v11 };
FuzzerInjectionPoint(15);
        try { v18.slice(268435440n, v11); } catch (e) {}
FuzzerInjectionPoint(16);
        eval(a6, C1, v4, a15);
FuzzerInjectionPoint(17);
        return a6;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f14(v13);
FuzzerInjectionPoint(20);
    return f14(v12.__proto__);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v25 = f5(f5);
FuzzerInjectionPoint(23);
v25();
FuzzerInjectionPoint(24);
const t22 = f5(v25);
FuzzerInjectionPoint(25);
t22();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(27);
f5(v4, v25, f5);