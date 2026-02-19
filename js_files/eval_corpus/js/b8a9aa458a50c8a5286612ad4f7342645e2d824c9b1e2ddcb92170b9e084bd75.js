
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.1736706920103803e+308];
FuzzerInjectionPoint(2);
const v1 = [-0.9127222677946776,-357.2002763558269,2.0];
FuzzerInjectionPoint(3);
let v3 = undefined;
FuzzerInjectionPoint(4);
v3 = v0;
FuzzerInjectionPoint(5);
gc({ type: "major" });
FuzzerInjectionPoint(6);
new Uint32Array();
FuzzerInjectionPoint(7);
const v10 = {};
FuzzerInjectionPoint(8);
for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(9);
    v11[v1];
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);