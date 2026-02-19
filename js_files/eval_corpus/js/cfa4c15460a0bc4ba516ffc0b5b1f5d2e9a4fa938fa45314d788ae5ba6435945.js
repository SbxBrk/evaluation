
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array();

const v5 = Array(10);

const v6 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];

const v7 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];

const v8 = [-596992.2717851705,1.3656356845740762e+308];

const v9 = { 3: v7, [v5]: v6, __proto__: v5, ...v8 };

const v10 = new Int8Array(10);

v10.toString();

try { new BigUint64Array(Int8Array, Array, 10); } catch (e) {}

new BigUint64Array(257);

128 & 128;

const v19 = [];

const v22 = new Int32Array();

v22[Int32Array] >>>= 3975;

([v19]).flat();

const v25 = [6.048573529595558,-1.0,-4.0,-3.0,-1e-15,1000.0,-1.7976931348623157e+308,0.26520528603057936];

new Int32Array(10, Uint8ClampedArray, Int32Array);

Int32Array.length = Int32Array;

Int16Array.f = Int16Array;

!false;

const v32 = v25.constructor;

new v32(Int8Array);

new v32(false);

/(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy.multiline;

let v38 = 268435456n << 268435456n;

v38++;

const v41 = [-1,1073741824,3,2147483648,-31269,7,10,-12,13];

new Int32Array(v25, Int32Array, Int32Array);

new Int32Array(v41);

Math.acosh(9007199254740990 % 9007199254740990);

class C49 {

}

const v50 = new C49();

const v51 = v50?.constructor;

try { new v51(); } catch (e) {}