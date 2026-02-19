
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F0();
FuzzerInjectionPoint(5);
new Uint16Array();
FuzzerInjectionPoint(6);
new Int16Array();
FuzzerInjectionPoint(7);
[862433184,193459004,536870887,9223372036854775807,-9223372036854775808,1787355887,-4294967295,41103,-2147483648];
FuzzerInjectionPoint(8);
let v12 = undefined;
FuzzerInjectionPoint(9);
v12 = -1199707794;
FuzzerInjectionPoint(10);
[-4096,4294967296];
FuzzerInjectionPoint(11);
for (let v15 = 0; v15 < 25; v15++) {
FuzzerInjectionPoint(12);
    for (let v16 = 0; v16 < 25; v16++) {
FuzzerInjectionPoint(13);
        const v18 = new Date(Date);
FuzzerInjectionPoint(14);
        const v19 = { __proto__: v18 };
FuzzerInjectionPoint(15);
        v12 + v16;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);