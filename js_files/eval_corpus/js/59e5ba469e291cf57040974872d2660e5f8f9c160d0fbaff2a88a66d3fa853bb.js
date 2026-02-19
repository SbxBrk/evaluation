
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.asyncIterator = -10;
FuzzerInjectionPoint(4);
    this.g = -10;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
Float64Array.prototype = Float64Array;
FuzzerInjectionPoint(10);
new Float64Array(6);
FuzzerInjectionPoint(11);
Int8Array.g = Int8Array;
FuzzerInjectionPoint(12);
const v11 = new Int8Array(2399);
FuzzerInjectionPoint(13);
~v11[1116];
FuzzerInjectionPoint(14);
8 >> 8;
FuzzerInjectionPoint(15);
-(8 - 8);
FuzzerInjectionPoint(16);
new Float32Array(8);
FuzzerInjectionPoint(17);
let v21 = 268435439;
FuzzerInjectionPoint(18);
v21--;
FuzzerInjectionPoint(19);
const v23 = `
FuzzerInjectionPoint(20);
    const v24 = /(zz)/mudg;
FuzzerInjectionPoint(21);
    const v25 = v24?.exec;
FuzzerInjectionPoint(22);
    try { new v25(1195); } catch (e) {}
FuzzerInjectionPoint(23);
    v24.unicodeSets;
FuzzerInjectionPoint(24);
    const v28 = /a(?:b)xa\ud808\udf45*/musy;
FuzzerInjectionPoint(25);
    class C29 {

    }
FuzzerInjectionPoint(27);
    new C29();
FuzzerInjectionPoint(28);
    new C29();
FuzzerInjectionPoint(29);
    C29[v28] /= v24;
FuzzerInjectionPoint(30);
`;
FuzzerInjectionPoint(31);
eval(v23);