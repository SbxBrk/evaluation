
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
v1.b = v1;
FuzzerInjectionPoint(3);
const v5 = Reflect.construct(URIError, []);
FuzzerInjectionPoint(4);
try { v5.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(5);
let v8 = undefined;
FuzzerInjectionPoint(6);
const v13 = {

    m(a10, a11) {
FuzzerInjectionPoint(8);
    },

};
FuzzerInjectionPoint(10);
v8 = v13;
FuzzerInjectionPoint(11);
v13.m(Reflect, Reflect);
FuzzerInjectionPoint(12);
function f17(a18, a19) {
FuzzerInjectionPoint(13);
    a19 / a19;
FuzzerInjectionPoint(14);
    4.0 !== 4.0;
FuzzerInjectionPoint(15);
    ("minor").trimLeft();
FuzzerInjectionPoint(16);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(17);
    const v29 = a19 + a19;
FuzzerInjectionPoint(18);
    v29 - v29;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v33 = new Uint8Array(255);
FuzzerInjectionPoint(21);
const v34 = v33.find(f17);
FuzzerInjectionPoint(22);
v34 ?? v34;