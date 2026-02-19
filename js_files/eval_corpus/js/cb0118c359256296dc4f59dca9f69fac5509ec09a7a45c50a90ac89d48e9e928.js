
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [-65535,-4294967297];
FuzzerInjectionPoint(5);
const v5 = {

    3316845: F0,

    [64]: v3,

    get b() {
FuzzerInjectionPoint(9);
        return 64;
FuzzerInjectionPoint(10);
    },

};
FuzzerInjectionPoint(12);
({}).constructor.entries(v5);