
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

const v3 = SuppressedError(SuppressedError, C1, 127);

const v4 = { h: v3 };

d8.serializer.serialize(v4);