
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array(6);
FuzzerInjectionPoint(2);
new Uint32Array();
FuzzerInjectionPoint(3);
function f11() {
FuzzerInjectionPoint(4);
    let v12 = 0;
FuzzerInjectionPoint(5);
    while ((() => {
FuzzerInjectionPoint(6);
            const v14 = v12 < 30271;
FuzzerInjectionPoint(7);
            const v15 = {};
FuzzerInjectionPoint(8);
            return v14;
FuzzerInjectionPoint(9);
        })()) {
FuzzerInjectionPoint(10);
        v12++;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return undefined >>> undefined;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v19 = f11.prototype;
FuzzerInjectionPoint(15);
v19.constructor(v19);
FuzzerInjectionPoint(16);
f11();
FuzzerInjectionPoint(17);
v2["values"]();
FuzzerInjectionPoint(18);
f11();
FuzzerInjectionPoint(19);
(256).constructor;
FuzzerInjectionPoint(20);
let v31 = undefined;
FuzzerInjectionPoint(21);
v31 = { 6: undefined };
FuzzerInjectionPoint(22);
new SharedArrayBuffer();
FuzzerInjectionPoint(23);