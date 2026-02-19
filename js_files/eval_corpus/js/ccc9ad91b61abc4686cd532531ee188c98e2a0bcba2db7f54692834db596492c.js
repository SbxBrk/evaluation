
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = 2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
    const v10 = {

        get g() {
FuzzerInjectionPoint(9);
            return 0.5669198735960851;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v11 = f4();
FuzzerInjectionPoint(15);
const v13 = [v11,v11,[v3,v11]];
FuzzerInjectionPoint(16);
function f15() {
FuzzerInjectionPoint(17);
    return F0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
JSON.parse(JSON.stringify(v13), f15);