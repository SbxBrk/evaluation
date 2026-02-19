
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    class C4 {

    }
FuzzerInjectionPoint(5);
    let v5 = {};
FuzzerInjectionPoint(6);
    const v6 = `
FuzzerInjectionPoint(7);
        let v7 = v5 ?? C4;
FuzzerInjectionPoint(8);
        [Date,v7,v5] = v2;
FuzzerInjectionPoint(9);
    `;
FuzzerInjectionPoint(10);
    eval(v6);
FuzzerInjectionPoint(11);
    return v6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();