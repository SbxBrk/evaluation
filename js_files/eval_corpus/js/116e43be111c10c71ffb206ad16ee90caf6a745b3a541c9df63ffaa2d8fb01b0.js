
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(631);
FuzzerInjectionPoint(2);
new Int32Array(622);
FuzzerInjectionPoint(3);
4 >> 4;
FuzzerInjectionPoint(4);
const v9 = new Uint8Array(4);
FuzzerInjectionPoint(5);
try { v9.reduce(622); } catch (e) {}
FuzzerInjectionPoint(6);
const v12 = [[Uint8Array,Int32Array,v2],Uint8ClampedArray,v9];
FuzzerInjectionPoint(7);
try { v12.values(); } catch (e) {}
FuzzerInjectionPoint(8);
const v15 = ([4,v12,622])?.entries;
FuzzerInjectionPoint(9);
try { new v15(); } catch (e) {}
FuzzerInjectionPoint(10);
const v18 = this?.TypeError;
FuzzerInjectionPoint(11);
try { new v18(this); } catch (e) {}
FuzzerInjectionPoint(12);
const v20 = this.console;
FuzzerInjectionPoint(13);
try { v20.dir(); } catch (e) {}
FuzzerInjectionPoint(14);
const v22 = v20.profileEnd();
FuzzerInjectionPoint(15);
v22 ?? v22;
FuzzerInjectionPoint(16);
const v24 = v22 ?? v22;
FuzzerInjectionPoint(17);
v24 ?? v24;
FuzzerInjectionPoint(18);
v20.profile();
FuzzerInjectionPoint(19);
function f28(a29) {
FuzzerInjectionPoint(20);
    a29[3] = a29;
FuzzerInjectionPoint(21);
    ("HJHZ")[1].length;
FuzzerInjectionPoint(22);
    try { ("callee").localeCompare(this); } catch (e) {}
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
Symbol.species = Symbol;
FuzzerInjectionPoint(25);
this[Symbol.toPrimitive] = f28;
FuzzerInjectionPoint(26);
const v37 = this.console;
FuzzerInjectionPoint(27);
try { v37.assert(); } catch (e) {}
FuzzerInjectionPoint(28);
v37.trace();
FuzzerInjectionPoint(29);
v37.warn(v37, this);
FuzzerInjectionPoint(30);