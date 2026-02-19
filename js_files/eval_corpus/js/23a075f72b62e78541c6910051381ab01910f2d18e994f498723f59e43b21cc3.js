
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [50982,512,3,9007199254740992,1073741825,1000,129,-3];
FuzzerInjectionPoint(2);
const v3 = {};
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v7 = String.fromCodePoint(65536);
FuzzerInjectionPoint(5);
    const v10 = Array(17601);
FuzzerInjectionPoint(6);
    v10.fill(v0);
FuzzerInjectionPoint(7);
    v10[13546] = v3;
FuzzerInjectionPoint(8);
    v10[8697] = v7;
FuzzerInjectionPoint(9);
    JSON.stringify(v10);
FuzzerInjectionPoint(10);
    return String;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
JSON.parse(3, f4);
FuzzerInjectionPoint(13);