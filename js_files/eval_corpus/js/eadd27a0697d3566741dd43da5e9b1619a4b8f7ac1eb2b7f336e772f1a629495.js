
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();

const v2 = v1.toUTCString();

let v3 = 0;

while ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0], v3 < 30271) {

    v3++;

}

this.externalizeString(v2);

class C11 extends Uint32Array {

}