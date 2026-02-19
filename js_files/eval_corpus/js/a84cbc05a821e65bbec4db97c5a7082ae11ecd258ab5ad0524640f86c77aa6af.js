
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-0.0,-1.6168234821743148,7.127004194974205];
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1(); } catch (e) {}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v4 = `
FuzzerInjectionPoint(6);
        (\`source\`).replaceAll(-4294967296, v1);
FuzzerInjectionPoint(7);
        try {
FuzzerInjectionPoint(8);
            eval();
FuzzerInjectionPoint(9);
        } catch(e10) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        try { Set.constructor(v2); } catch (e) {}
FuzzerInjectionPoint(12);
    `;
FuzzerInjectionPoint(13);
    eval(v4);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);