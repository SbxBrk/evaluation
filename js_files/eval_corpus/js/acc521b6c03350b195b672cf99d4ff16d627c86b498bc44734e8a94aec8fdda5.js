
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-9,-9,-9,-9,-9];
FuzzerInjectionPoint(2);
const v4 = `
FuzzerInjectionPoint(3);
    let v5;
FuzzerInjectionPoint(4);
    try { v5 = v3.sin(-9); } catch (e) {}
FuzzerInjectionPoint(5);
    delete v3[v5];
FuzzerInjectionPoint(6);
`;
FuzzerInjectionPoint(7);
const v8 = eval(v4);
FuzzerInjectionPoint(8);
function F9(a11, a12, a13) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    delete v3[eval];
FuzzerInjectionPoint(11);
    var h = v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
("number").split;
FuzzerInjectionPoint(14);