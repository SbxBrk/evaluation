
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -10025;
FuzzerInjectionPoint(2);
const v2 = v1++;
FuzzerInjectionPoint(3);
const v3 = v1 * v1;
FuzzerInjectionPoint(4);
const v4 = v1++;
FuzzerInjectionPoint(5);
const v7 = Date();
FuzzerInjectionPoint(6);
let v8;
FuzzerInjectionPoint(7);
try { v8 = v7.getMonth(); } catch (e) {}
FuzzerInjectionPoint(8);
const v9 = [-12,268435456,-2147483649,536870888];
FuzzerInjectionPoint(9);
let v10;
FuzzerInjectionPoint(10);
try { v10 = v9.flat(); } catch (e) {}
FuzzerInjectionPoint(11);
const v11 = [1148750959,-185745638,-1073741824,-9938,-62556,-163255572,1949696309,-14];
FuzzerInjectionPoint(12);
const v12 = [-5,15895,-65535,1027898373,-65536,1258642147,255,-1206757092,1232609829,-883864367];
FuzzerInjectionPoint(13);
v12[2] = v12;
FuzzerInjectionPoint(14);
3 !== 3;
FuzzerInjectionPoint(15);
3 >>> 3;
FuzzerInjectionPoint(16);
Uint32Array.length = Uint32Array;
FuzzerInjectionPoint(17);
const v17 = new Uint32Array(10000);
FuzzerInjectionPoint(18);
v17.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(19);
class C19 extends Uint32Array {

    [v9];

}
FuzzerInjectionPoint(22);
try { Uint32Array.call(v4); } catch (e) {}
FuzzerInjectionPoint(23);
C19[9] = v10;
FuzzerInjectionPoint(24);
v7.h = v8;
FuzzerInjectionPoint(25);
v12.toString(C19, v2, "now", v9, v11, v3);