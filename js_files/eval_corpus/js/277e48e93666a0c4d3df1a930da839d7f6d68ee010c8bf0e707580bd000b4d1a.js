
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-674208.9072922356,1.0,-559.8937262833725,0.05174028647969464,-654908.0738185686,-7.967030231299804,-2.0,2.0,-7.998345643728157e+307];
FuzzerInjectionPoint(2);
const v4 = Object.seal(Int32Array);
FuzzerInjectionPoint(3);
for (let i7 = 0, i8 = 10; i8; i8--) {
FuzzerInjectionPoint(4);
    const v15 = [this,i8];
FuzzerInjectionPoint(5);
    Reflect.apply(v0.indexOf, v4, v15);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);