
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,7.45172249867382e+307,3.9667296422169116,0.7356803090440215,-5.0911504371015255,0.9469852681752501,-2.0,-1.5294186606572424e+308,2.0];
FuzzerInjectionPoint(2);
const v3 = `
FuzzerInjectionPoint(3);
    /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(4);
`;
FuzzerInjectionPoint(5);
const v5 = { type: v3 };
FuzzerInjectionPoint(6);
v5.toJSON = v0;
FuzzerInjectionPoint(7);
JSON.parse(JSON.stringify(v5, -1215265058, 268435441));
FuzzerInjectionPoint(8);