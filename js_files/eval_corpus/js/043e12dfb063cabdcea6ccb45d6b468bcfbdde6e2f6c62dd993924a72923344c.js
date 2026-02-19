
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = ("e").toLocaleUpperCase("e", "e", "e", "e"); } catch (e) {}
FuzzerInjectionPoint(3);
const v3 = [1.0,1.0];
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    for (const v9 in "toTimeString") {
FuzzerInjectionPoint(6);
        v9[0] = v9;
FuzzerInjectionPoint(7);
        const v10 = v9.constructor;
FuzzerInjectionPoint(8);
        try { new v10(); } catch (e) {}
FuzzerInjectionPoint(9);
        const v12 = v10?.apply;
FuzzerInjectionPoint(10);
        try { v12(v1, v1); } catch (e) {}
FuzzerInjectionPoint(11);
        try { v12(v12, Infinity); } catch (e) {}
FuzzerInjectionPoint(12);
        let v15;
FuzzerInjectionPoint(13);
        try { v15 = new v12(-42292n, v3); } catch (e) {}
FuzzerInjectionPoint(14);
        v15 ?? v15;
FuzzerInjectionPoint(15);
        v15 ?? v15;
FuzzerInjectionPoint(16);
        let v18;
FuzzerInjectionPoint(17);
        try { v18 = new v10(a7, f6, v3, v12); } catch (e) {}
FuzzerInjectionPoint(18);
        try { v18.blink("BoKQF", v10); } catch (e) {}
FuzzerInjectionPoint(19);
        try { v18.substring("BoKQF", v9); } catch (e) {}
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return "e";
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f6("BoKQF");
FuzzerInjectionPoint(24);
f6(f6);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(26);
f6(v1);
FuzzerInjectionPoint(27);